import { createHash, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import { HttpError } from './errors.js';

const secret = () => randomBytes(32).toString('base64url');
const digest = (s: string) => createHash('sha256').update(s).digest();
export function tokenMatches(value: unknown, expected: string): boolean {
  return typeof value === 'string' && value.length > 0 && timingSafeEqual(digest(value), digest(expected));
}

type Device = {
  name: string;
  locale: string;
  ip: string;
  online: number;
  connectedAt: number;
  lastSeen: number;
  method: 'qr' | 'token';
};

function description(raw: unknown) {
  const d = raw && typeof raw === 'object' ? raw as Record<string, unknown> : {};
  const name = typeof d.name === 'string'
    ? d.name.replace(/[\p{Cc}\p{Cf}]/gu, '').trim().slice(0, 48)
    : '';
  const locale = typeof d.locale === 'string' && /^[a-zA-Z0-9-]{2,35}$/.test(d.locale) ? d.locale : '';
  return { name: name || 'Браузер', locale };
}

type Attempt = { phone: string; code: string; number: string; until: number };

// Only the open owner panel sees the QR secret. The phone needs both halves.
// Device sessions are kept in memory, separately from the configuration token.
export class Pairing {
  private panel?: { id: string; until: number; heartbeat: number };
  private pending?: Attempt;
  private devices = new Map<string, Device>();
  private owners = new Set<Device>();
  private recent: number[] = [];

  constructor(private now = Date.now) {}

  accepts(value: unknown): boolean {
    return typeof value === 'string' && this.devices.has(digest(value).toString('hex'));
  }

  // The client label is for display only. The address always comes from the socket.
  connected(token: string, raw: unknown, ip: string) {
    const identity = description(raw);
    const device = this.devices.get(digest(token).toString('hex')) ?? {
      ...identity, method: 'token' as const, online: 0, ip, connectedAt: this.now(), lastSeen: this.now(),
    };
    if (device.method === 'token') this.owners.add(device);
    if (!device.online) device.connectedAt = this.now();
    Object.assign(device, identity, { ip, lastSeen: this.now() });
    device.online++;
    return () => {
      device.lastSeen = this.now();
      device.online--;
      this.owners.delete(device);
    };
  }

  list() {
    return [...this.owners, ...this.devices.values()].map(device => ({
      ...device, online: device.online > 0, lastSeen: device.online ? this.now() : device.lastSeen,
    }));
  }

  handle(action: string, owner: boolean, body: Record<string, unknown>) {
    const now = this.now();
    const panel = this.panel;
    const active = panel && panel.until > now && panel.heartbeat > now;
    if (!active || (this.pending && this.pending.until <= now)) this.pending = undefined;
    if (action === 'request') {
      if (!active) throw new HttpError(409, 'На компьютере откройте «Подключить телефон» и включите приём.');
      if (this.pending) throw new HttpError(409, 'Дождитесь завершения предыдущего подключения.');
      this.recent = this.recent.filter(t => t > now - 60_000);
      if (this.recent.length >= 6) throw new HttpError(429, 'Слишком много запросов. Попробуйте через минуту.');
      this.recent.push(now);
      const phone = secret();
      const number = String(randomInt(1000, 10000));
      const until = Math.min(now + 60_000, panel.until);
      this.pending = { phone, code: secret(), number, until };
      return { phone, number, remaining: until - now };
    }

    const pending = this.pending;
    if (action === 'exchange' || action === 'cancel') {
      if (!pending || !tokenMatches(body.phone, pending.phone))
        throw new HttpError(410, 'Запрос не найден или срок действия кода истёк.');
      if (action === 'cancel') {
        this.pending = undefined;
        return {};
      }
      if (!tokenMatches(body.code, pending.code))
        throw new HttpError(400, 'Этот QR-код относится к другому запросу.');
      if (this.devices.size >= 32) throw new HttpError(409, 'Достигнут лимит подключённых устройств.');
      this.pending = undefined;
      const token = 'device_' + secret();
      this.devices.set(digest(token).toString('hex'), {
        ...description(body.device), ip: '', method: 'qr', online: 0, connectedAt: now, lastSeen: now,
      });
      return { token };
    }

    if (!owner) throw new HttpError(403, 'Включить приём можно только с основным токеном.');
    if (action === 'enable') {
      this.pending = undefined;
      const id = secret();
      this.panel = { id, until: now + 300_000, heartbeat: now + 8000 };
      return { id };
    }
    if (!active || !tokenMatches(body.id, panel.id))
      throw new HttpError(410, 'Приём завершён. Включите его снова.');
    if (action === 'close') {
      this.pending = this.panel = undefined;
      return {};
    }
    if (action === 'dismiss') {
      if (pending && tokenMatches(body.code, pending.code)) this.pending = undefined;
      return {};
    }
    if (action !== 'poll') throw new HttpError(404, 'Не найдено');
    panel.heartbeat = now + 8000;
    return {
      remaining: panel.until - now,
      count: this.devices.size,
      qr: pending && { code: pending.code, number: pending.number, remaining: pending.until - now },
    };
  }
}
