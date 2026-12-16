import { useEffect, useState } from 'preact/hooks';
import { api } from '../api';
import { limitsByAgent, useApp } from '../store';

const labels = {
  auto: 'Авто', none: 'Скрыть', context: 'Только контекст', short: 'Только пять часов', week: 'Только неделя',
  both: 'Контекст и неделя в одном кольце', caps: 'Оба лимита', split: 'Контекст и неделя рядом',
  all: 'Контекст и оба лимита', compactShort: 'Контекст и пять часов',
};
export type Mode = keyof typeof labels;
type Limit = Awaited<ReturnType<typeof api.accountLimits>>['weekly'];
type Usage = { weekly: Limit; fiveHour: Limit };

export function availableModes(weekly?: Limit, fiveHour?: Limit): Mode[] {
  const modes: Mode[] = ['auto', 'none', 'context'];
  if (fiveHour) modes.push('short');
  if (weekly) modes.push('week');
  if (weekly && fiveHour) modes.push('caps', 'all');
  if (weekly) modes.push('both', 'split');
  if (fiveHour && !weekly) modes.push('compactShort');
  return modes;
}

export function resolveMode(saved: Mode, weekly?: Limit, fiveHour?: Limit): Mode {
  if (saved !== 'auto' && availableModes(weekly, fiveHour).includes(saved)) return saved;
  if (fiveHour && weekly) return 'all';
  return weekly ? 'both' : fiveHour ? 'compactShort' : 'context';
}

const keyFor = (engine: string) => 'remotellm.' + engine + 'Dial';

export function useDialMode(engine: string): Mode {
  const key = keyFor(engine);
  const read = () => {
    const saved = localStorage.getItem(key) as Mode;
    return Object.hasOwn(labels, saved) ? saved : 'auto';
  };
  const [mode, setMode] = useState<Mode>(read);
  useEffect(() => {
    const sync = () => setMode(read());
    sync();
    window.addEventListener(key, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(key, sync);
      window.removeEventListener('storage', sync);
    };
  }, [key]);
  return mode;
}

function current(limit: Limit, now: number) {
  return limit && limit.resetsAt * 1000 > now ? limit : null;
}

export function useLimits(id: string, engine: string, enabled: boolean, open: boolean) {
  const [value, setValue] = useState<Usage | undefined>(() => {
    const last = enabled && limitsByAgent.get(engine);
    if (!last) return;
    const now = Date.now();
    return { weekly: current(last.weekly, now), fiveHour: current(last.fiveHour, now) };
  });
  const [attempt, setAttempt] = useState(0);
  // При задержке ответа сбрасываем только истёкшее окно.
  useEffect(() => {
    if (!value) return;
    const expires = Math.min(value.weekly?.resetsAt ?? Infinity, value.fiveHour?.resetsAt ?? Infinity) * 1000;
    if (!Number.isFinite(expires)) return;
    const expire = () => {
      const now = Date.now();
      if (now >= expires) setValue(old => old === value ? {
        weekly: current(value.weekly, now), fiveHour: current(value.fiveHour, now),
      } : old);
    };
    const timer = window.setTimeout(expire, Math.max(0, expires - Date.now()));
    document.addEventListener('visibilitychange', expire);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', expire);
    };
  }, [value]);

  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!enabled) { setValue(undefined); setLoading(false); return; }
    let stopped = false;
    let pending = false;
    let timer: number;
    let active: AbortController | undefined;
    async function refresh() {
      if (pending || stopped || document.hidden) return;
      window.clearTimeout(timer);
      pending = true;
      setLoading(true);
      active = new AbortController();
      const deadline = window.setTimeout(() => active?.abort(), 8000);
      let result: Usage;
      try {
        result = await api.accountLimits(id, active.signal);
      } catch {
        result = { weekly: null, fiveHour: null };
      } finally {
        window.clearTimeout(deadline);
        pending = false;
      }
      if (stopped) return;
      const now = Date.now();
      const weekly = current(result?.weekly, now);
      const fiveHour = current(result?.fiveHour, now);
      const snapshot = { weekly, fiveHour };
      limitsByAgent.set(engine, snapshot);
      setValue(snapshot);
      setLoading(false);
      const reset = Math.min(weekly?.resetsAt ?? Infinity, fiveHour?.resetsAt ?? Infinity) * 1000;
      timer = window.setTimeout(refresh, Math.min(60000, reset - now));
    }
    void refresh();
    document.addEventListener('visibilitychange', refresh);
    return () => {
      stopped = true;
      active?.abort();
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [enabled, id, engine, open, attempt]);
  const display = (limit: Limit | undefined) => enabled && value ? limit ?? (loading ? undefined : null) : undefined;
  return { weekly: display(value?.weekly), fiveHour: display(value?.fiveHour), retry: () => setAttempt(n => n + 1) };
}

export function ringStyle(pct: number) {
  const colors = ['var(--accent)', 'var(--ring-gold)', 'var(--ring-orange)', 'var(--ring-coral)', 'var(--ring-red)'];
  const position = Math.min(4, Math.max(0, (pct - 50) / 10));
  const index = Math.min(3, Math.floor(position));
  return { '--from': colors[index], '--to': colors[index + 1], '--mix': (position - index) * 100 + '%' };
}

function arc(radius: number, pct = 0) {
  return <>
    <circle cx="22" cy="22" r={radius} stroke="var(--border)" />
    <circle class="context-ring__arc" style={ringStyle(pct)} cx="22" cy="22" r={radius} pathLength="100" stroke-dasharray={`${pct} 100`}
      stroke-linecap={pct ? 'round' : 'butt'} transform="rotate(-90 22 22)" />
  </>;
}

export function LimitRing({ used, inner, dual, contextPct }: {
  used?: number; inner?: number; dual?: boolean; contextPct?: number;
}) {
  const value = dual ? inner : used;
  return <span aria-hidden="true" class={'context-ring' + (dual ? ' context-ring--double' : '') + (value === 100 ? ' context-ring--full' : '')}>
    <svg viewBox="0 0 44 44" fill="none" stroke-width={dual ? 2.8 : 3.2}>
      {arc(dual ? 20 : 19.25, used)}
      {dual && arc(15, contextPct ?? inner)}
    </svg>
    {value == null ? '—' : value + '%'}
  </span>;
}

function Preview({ mode }: { mode: Mode }) {
  switch (mode) {
    case 'none': return null;
    case 'context': return <LimitRing used={43} />;
    case 'short': return <LimitRing used={28} />;
    case 'week': return <LimitRing used={76} />;
    case 'compactShort': return <LimitRing used={28} inner={43} dual />;
    case 'both': return <LimitRing used={76} inner={43} dual />;
    case 'caps': return <LimitRing used={76} inner={28} dual />;
    case 'split': return <><LimitRing used={43} /><LimitRing used={76} /></>;
    case 'all': return <><LimitRing used={43} /><LimitRing used={76} inner={28} dual /></>;
  }
}

function Settings({ engine, mixed }: { engine: string; mixed: boolean }) {
  const mode = useDialMode(engine);
  const key = keyFor(engine);
  const claude = engine === 'claude';
  const chatId = useApp(s => Object.values(s.chats).find(c => (c.agent?.id ?? s.agent.id) === engine)?.id ?? '');
  const online = useApp(s => s.conn === 'online');
  const { weekly, fiveHour, retry } = useLimits(chatId, engine, online, true);
  const choices = availableModes(weekly, fiveHour);
  const actual = choices.includes(mode) ? mode : 'auto';
  const automatic = resolveMode('auto', weekly, fiveHour);
  return <fieldset class="dial-settings">
    <legend>Индикатор в шапке чата{mixed ? ' · ' + (claude ? 'Claude' : 'Codex') : ''}</legend>
    {choices.map(option =>
      <label key={option} class="dial-option">
        <span class="dial-option__label">{labels[option]}</span>
        <Preview mode={option === 'auto' ? automatic : option} />
        <input type="radio" name={key} value={option} checked={actual === option} onChange={() => {
          localStorage.setItem(key, option);
          window.dispatchEvent(new Event(key));
        }} />
      </label>)}
    <p class="hint">{weekly && fiveHour
      ? 'В режиме «Авто» слева контекст, справа расход за пять часов внутри и за неделю снаружи.'
      : weekly || fiveHour
        ? 'В режиме «Авто» внутри контекст, снаружи расход ' + (weekly ? 'за неделю.' : 'за пять часов.')
        : !online ? 'Нет связи' : weekly === undefined ? 'Проверяем доступные лимиты…' : 'Доступен только контекст.'}</p>
    {online && weekly === null && fiveHour === null && <button type="button" class="dial-retry" onClick={retry}>Повторить</button>}
  </fieldset>;
}

export function DialSettings() {
  const codex = useApp(s => s.agent.id === 'codex' || Object.values(s.chats).some(c => c.agent?.id === 'codex'));
  const claude = useApp(s => s.agent.id === 'claude' || Object.values(s.chats).some(c => c.agent?.id === 'claude'));
  return <>
    {codex && <Settings engine="codex" mixed={claude} />}
    {claude && <Settings engine="claude" mixed={codex} />}
  </>;
}

function remaining(until: number) {
  const mins = Math.max(0, Math.ceil((until - Date.now()) / 60000));
  return [mins >= 1440 && Math.floor(mins / 1440) + ' д', mins >= 60 && Math.floor(mins / 60) % 24 + ' ч', mins % 60 + ' мин'].filter(Boolean).join(' ');
}

export function LimitBlock({ value, retry, offline, name, short = false }: {
  value: Limit | undefined; retry: () => void; offline: boolean; name: string; short?: boolean;
}) {
  const title = short ? 'Лимит на 5 часов' : 'Недельный лимит';
  const used = value?.usedPercent;
  return <div class="context-card__body weekly-block">
    <div class="context-card__head">
      <LimitRing used={used} />
      <div class="context-card__detail">
        <h2 class="sheet__title">{title}</h2>
        <span class="hint">{name} · Весь аккаунт</span>
      </div>
    </div>
    {value ? <ul class="ctx__list" aria-label={title + " " + name}>
      {[
        ['Использовано', value.usedPercent + '%'],
        ['Осталось', (100 - value.usedPercent) + '%'],
        ['Сброс', new Date(value.resetsAt * 1000).toLocaleString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })],
        ['До сброса', remaining(value.resetsAt * 1000)],
      ].map(([label, text]) => <li key={label} class="ctx__row"><span>{label}</span>
        <span class="ctx__tokens" style={label === 'Осталось' ? { fontWeight: 700, color: value.usedPercent >= 90 ? 'var(--ring-red)' : 'var(--text)' } : undefined}>{text}</span></li>)}
    </ul> : <div class="ctx__row weekly-state" role="status">
      <span>{offline ? 'Нет связи' : value === undefined ? 'Загрузка…' : 'Лимит недоступен'}</span>
      {!offline && value === null && <button type="button" onClick={retry}>Повторить</button>}
    </div>}
  </div>;
}
