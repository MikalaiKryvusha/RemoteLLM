import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import test from 'node:test';
import { createApi } from '../src/http.js';

test('fork clients and upstream receive the same limits over HTTP', async t => {
  const week = { usedPercent: 42, resetsAt: 1900000000 };
  const fiveHour = { ...week, usedPercent: 12 };
  let id = 'codex';
  let available = true;
  const runtime = {
    chat: (key: string) => { assert.equal(key, 'demo'); return { id: key }; },
    agentOf: () => ({ id }),
    engine: () => ({ id, usageLimits: async () => available ? { week, fiveHour, at: 1 } : null }),
  };
  type Args = Parameters<typeof createApi>;
  const server = createServer(createApi({ token: 'test', dataDir: process.cwd() } as Args[0],
    {} as Args[1], runtime as unknown as Args[2], {} as Args[3]));
  server.listen(0, '127.0.0.1');
  t.after(() => { server.close(); });
  await once(server, 'listening');
  const addr = server.address();
  assert.ok(addr && typeof addr !== 'string');
  const base = 'http://127.0.0.1:' + addr.port + '/api/';
  async function get(path: string) {
    const res = await fetch(base + path,
      { headers: { authorization: 'Bearer test' } });
    assert.equal(res.status, 200, path);
    return res.json();
  }
  assert.deepEqual(await get('chats/demo/limits'), { limits: { week, fiveHour, at: 1 } });
  assert.deepEqual(await get('chats/demo/weekly-limit'), { weekly: week });
  assert.deepEqual(await get('account-limits'), { weekly: week, fiveHour });
  id = 'claude';
  assert.deepEqual(await get('chats/demo/weekly-limit'), { weekly: null });
  assert.deepEqual(await get('chats/demo/account-limits'), { weekly: week, fiveHour });
  available = false;
  assert.deepEqual(await get('chats/demo/account-limits'), { weekly: null, fiveHour: null });
});
