// File bytes must reach the agent in the sending chat, without a client-supplied path.
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { createServer, request } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test, { type TestContext } from 'node:test';
import { loadConfig } from '../src/config.js';
import { ENGINES } from '../src/engines/index.js';
import { createApi } from '../src/http.js';
import { Media } from '../src/media.js';
import { Runtime } from '../src/runtime.js';
import { Store } from '../src/store.js';

type Upload = { id: string; size: number };
async function setup(t: TestContext) {
  const dir = mkdtempSync(join(tmpdir(), 'remote-files-'));
  const config = loadConfig(join(dir, 'config.json'));
  config.dataDir = join(dir, 'data');
  mkdirSync(join(dir, 'demo'));
  config.projects = [{ id: 'demo', name: 'Demo', path: join(dir, 'demo') }];
  config.autoProjectRoots = [];
  config.engine = 'files-fixture';
  config.defaultPermissionMode = 'default';
  const received: string[] = [];
  ENGINES[config.engine] = () => ({
    id: 'files-fixture', displayName: 'Fixture', agentName: 'Fixture', models: async () => [], permissionModes: ['default'], canSteer: true,
    start() {
      let close!: () => void;
      const done = new Promise<void>(resolve => { close = resolve; });
      return {
        done, close, steerTarget: 'turn',
        send(text) { received.push(text); },
        async steer(_target, text) { received.push(text); return true; },
        async interrupt() {}, async setPermissionMode() {}, async setModel() {}, async setEffort() {},
      };
    },
  });
  const store = new Store(config.dataDir, { onChat() {}, onEntry() {} });
  const media = new Media(join(config.dataDir, 'media'));
  const runtime = new Runtime(config, store, media, () => {});
  const server = createServer(createApi(config, store, runtime, media));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(async () => {
    runtime.shutdown();
    server.closeAllConnections();
    await new Promise<void>(resolve => server.close(() => resolve()));
    delete ENGINES[config.engine];
    rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
  });
  const { port } = server.address() as { port: number };
  const chat = runtime.createChat('demo', 'Files').id;
  const url = (id: string) => 'http://127.0.0.1:' + port + '/api/chats/' + id;
  const headers = { authorization: 'Bearer ' + config.token };
  const upload = async (data: Uint8Array, ext = '') => {
    const res = await fetch(url(chat) + '/attachments?ext=' + ext, { method: 'POST', headers, body: Buffer.from(data) });
    assert.equal(res.status, 201);
    return await res.json() as Upload;
  };
  const post = (body: object, id = chat) => fetch(url(id) + '/messages', { method: 'POST', headers, body: JSON.stringify(body) });
  return { chat, store, runtime, url, upload, received, headers, post, root: join(config.dataDir, 'attachments', chat) };
}

test('original bytes, same name, repeated upload, no extension, ordinary and steered sends', async t => {
  const { upload, post, root, chat, received, store } = await setup(t);
  const bytes = Buffer.from([0, 3, 255, 254, 1, 0]);
  const first = await upload(bytes, 'mp4');
  assert.deepEqual(await upload(bytes, 'mp4'), first);
  const other = await upload(Buffer.from('second'), 'mp4');
  const empty = await upload(Buffer.alloc(0));
  assert.equal(first.size, bytes.length);
  assert.notEqual(other.id, first.id);
  assert.equal(readdirSync(root).length, 3);
  assert.deepEqual(readFileSync(join(root, first.id)), bytes);
  assert.equal(readFileSync(join(root, empty.id)).length, 0);
  const files = [{ ...first, name: 'Пример.mp4' }, { ...empty, name: 'Makefile' }];
  assert.equal((await post({ files })).status, 202);
  assert.equal((await post({ text: 'next', steerTarget: 'turn', files: [{ ...other, name: 'Пример.mp4' }] })).status, 202);
  assert.equal(received.length, 2);
  assert.ok(received[0].includes(join(root, first.id)) && received[0].includes(join(root, empty.id)));
  assert.ok(received[1].includes(join(root, other.id)) && received[1].includes('next'));
  const entries = store.entries(chat).flatMap(e => e.kind === 'user' ? [e] : []);
  assert.equal(entries.length, 2);
  assert.deepEqual(entries[0].files, files);
  assert.equal(entries[0].text, '');
  assert.equal(entries[1].text, 'next');
  assert.equal(entries[1].delivery, 'steer');
  assert.ok(!JSON.stringify(entries).includes(JSON.stringify(root).slice(1, -1)));
});

test('rejects unauthorized uploads, forged paths, missing or foreign IDs and too many files', async t => {
  const { chat, url, upload, post, received, runtime } = await setup(t);
  assert.equal((await fetch(url(chat) + '/attachments', { method: 'POST', body: 'x' })).status, 401);
  const item = { ...await upload(Buffer.from('a')), name: 'notes.txt' };
  const other = runtime.createChat('demo', 'Other').id;
  assert.equal((await post({ files: [item] }, other)).status, 404);
  for (const files of [[{ ...item, id: '../file' }], [{ ...item, name: 'bad\nname' }], Array(7).fill(item), 'test', [null]]) {
    assert.equal((await post({ text: 'must not arrive', files })).status, 400);
  }
  assert.equal(received.length, 0);
});

test('rejects oversized requests before writing and ignores an unsafe extension', async t => {
  const { chat, root, url, headers, upload } = await setup(t);
  const status = await new Promise<number | undefined>((resolve, reject) => {
    const req = request(url(chat) + '/attachments', {
      method: 'POST', headers: { ...headers, 'content-length': 256 * 1024 * 1024 + 1 },
    }, res => { res.resume(); resolve(res.statusCode); req.destroy(); });
    req.on('error', reject);
    req.flushHeaders();
  });
  assert.equal(status, 413);
  const file = await upload(Buffer.from('body'), '..%2Fname');
  assert.match(file.id, /^[a-f0-9]{64}$/);
  assert.deepEqual(readdirSync(root), [file.id]);
});

test('interrupted file leaves no entry or partial download', async t => {
  const { chat, root, url, headers, received } = await setup(t);
  const req = request(url(chat) + '/attachments', { method: 'POST', headers });
  req.on('error', () => {});
  req.write('partial');
  const wait = () => new Promise(resolve => setTimeout(resolve, 20));
  const count = () => { try { return readdirSync(root).length; } catch { return 0; } };
  for (let i = 0; i < 100 && count() === 0; i++) await wait();
  const started = count();
  req.destroy();
  assert.equal(started, 1);
  for (let i = 0; i < 100 && count() > 0; i++) await wait();
  assert.equal(count(), 0);
  assert.equal(received.length, 0);
});
