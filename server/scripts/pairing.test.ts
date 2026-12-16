import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { WebSocket } from 'ws';
import { Pairing } from '../src/pairing.js';

test('приём и QR истекают, закрытие, отмена и повторная выдача отменяют старый код', () => {
  let now = 1;
  const pair = new Pairing(() => now);
  const call = (action: string, body = {}) => pair.handle(action, true, body);
  const { id } = call('enable');
  const first = call('request');
  const { qr } = call('poll', { id });
  assert.ok(qr);
  assert.throws(() => call('request'), /предыдущего/);
  call('dismiss', { id, code: qr.code });
  assert.throws(() => call('exchange', { phone: first.phone, code: qr.code }), /истёк/);
  const second = call('request');
  call('cancel', { phone: second.phone });
  assert.equal(call('poll', { id }).qr, undefined);
  const third = call('request');
  for (let i = 0; i < 10; i++) {
    now += 6000;
    call('poll', { id });
  }
  assert.equal(call('poll', { id }).qr, undefined);
  assert.throws(() => call('exchange', third), /истёк/);
  call('request');
  now += 8000;
  assert.throws(() => call('poll', { id }), /завершён/);
  const next = call('enable');
  call('close', next);
  assert.throws(() => call('request'), /приём/);
  const last = call('enable');
  for (let i = 0; i < 49; i++) {
    now += 6000;
    call('poll', last);
  }
  now += 6000;
  assert.throws(() => call('poll', last), /завершён/);
});

test('сервер ограничивает число запросов и не выдаёт код телефону', () => {
  let now = 0;
  const pair = new Pairing(() => now);
  pair.handle('enable', true, {});
  for (let i = 0; i < 6; i++) {
    const phone = pair.handle('request', false, {});
    assert.ok(!('code' in phone));
    pair.handle('cancel', false, phone);
  }
  assert.throws(() => pair.handle('request', false, {}), /много запросов/);
  now += 60_001;
  pair.handle('enable', true, {});
  assert.ok(pair.handle('request', false, {}).phone);
});

test('два телефона, разные ключи, общие проекты, HTTP и WebSocket', { timeout: 20000 }, async t => {
  const dir = mkdtempSync(join(tmpdir(), 'remotellm-pair-'));
  const config = join(dir, 'config.json');
  const owner = randomBytes(32).toString('base64url');
  const reserve = createServer().listen(0, '127.0.0.1');
  await once(reserve, 'listening');
  const addr = reserve.address();
  assert.ok(addr && typeof addr !== 'string');
  const { port } = addr;
  reserve.close();
  await once(reserve, 'close');
  writeFileSync(config, JSON.stringify({
    host: '127.0.0.1', port, token: owner, dataDir: dir, autoProjectRoots: [], imageRoots: [],
    projects: [{ id: 'demo', name: 'Demo', path: dir }],
  }));
  const child = spawn(process.execPath, [fileURLToPath(new URL('../src/index.js', import.meta.url))], {
    env: { ...process.env, REMOTELLM_CONFIG: config }, windowsHide: true, stdio: ['ignore', 'pipe', 'inherit'],
  });
  const sockets: WebSocket[] = [];
  t.after(async () => {
    sockets.forEach(s => s.terminate());
    if (child.exitCode === null && child.signalCode === null) {
      const exited = once(child, 'exit');
      child.kill();
      await exited;
    }
    rmSync(dir, { recursive: true, force: true });
  });
  await once(child.stdout, 'data');
  const base = 'http://127.0.0.1:' + port;
  async function api(path: string, token = '', body?: object, status = 200) {
    const response = await fetch(base + '/api/' + path, {
      method: body ? 'POST' : 'GET', body: JSON.stringify(body),
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    });
    assert.equal(response.status, status, path);
    return response.json();
  }
  await api('pair/enable', '', {}, 403);
  await api('pair/request', '', {}, 409);
  const panel = await api('pair/enable', owner, {});
  async function phone() {
    const request = await api('pair/request', '', {});
    await api('pair/poll', '', panel, 403);
    const { qr } = await api('pair/poll', owner, panel);
    assert.equal(qr.number, request.number);
    assert.ok(!qr.phone && !request.code);
    await api('pair/exchange', '', { phone: 'other', code: qr.code }, 410);
    await api('pair/exchange', '', { phone: request.phone, code: 'other' }, 400);
    const claim = { phone: request.phone, code: qr.code };
    const { token } = await api('pair/exchange', '', claim);
    await api('pair/exchange', '', claim, 410);
    assert.notEqual(token, owner);
    await api('pair/enable', token, {}, 403);
    const socket = new WebSocket(base.replace('http:', 'ws:') + '/ws');
    sockets.push(socket);
    await once(socket, 'open');
    const hello = once(socket, 'message');
    socket.send(JSON.stringify({ type: 'auth', token,
      device: { name: 'Телефон ' + sockets.length, locale: 'ru-BY', ip: '192.0.2.3' },
    }));
    assert.equal(JSON.parse(String((await hello)[0])).type, 'hello');
    return { token, code: qr.code, socket };
  }
  const a = await phone();
  const b = await phone();
  assert.notEqual(a.token, b.token);
  assert.notEqual(a.code, b.code);
  await api('devices', a.token, undefined, 403);
  const clients = await api('devices', owner);
  assert.equal(clients.length, 2);
  assert.deepEqual(clients.map((c: { name: string }) => c.name), ['Телефон 1', 'Телефон 2']);
  for (const device of clients) {
    assert.equal(device.ip, '127.0.0.1');
    assert.equal(device.locale, 'ru-BY');
    assert.equal(device.online, true);
    assert.ok(!JSON.stringify(device).includes(a.token));
  }
  await api('pair/close', owner, panel);
  await api('projects', a.code, undefined, 401);
  assert.deepEqual(await api('projects', a.token), await api('projects', b.token));
  const events = [a,b].map(({ socket }) => once(socket, 'message'));
  const chat = await api('chats', a.token, { projectId: 'demo', title: 'Shared', permissionMode: 'default' }, 201);
  for (const [raw] of await Promise.all(events)) assert.equal(JSON.parse(String(raw)).chat.id, chat.id);
  assert.equal((await api('chats/' + chat.id, b.token)).title, 'Shared');
  assert.equal((await api('chats/' + chat.id, owner)).title, 'Shared');
});
