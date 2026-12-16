import assert from 'node:assert/strict';
import test from 'node:test';
import { UsageReader } from '../src/engines/usage.js';
import { usageWindows } from '../src/engines/claude/usage.js';

const now = Date.now();
const resets_at = new Date(now + 600000).toISOString();
const five_hour = { utilization: 28, resets_at };
const seven_day = { utilization: 76, resets_at };
const data = { rate_limits_available: true, rate_limits: { five_hour, seven_day } };

test('Claude: each window has its own percentage and reset', () => {
  const limits = usageWindows(data);
  assert.equal(limits.fiveHour?.usedPercent, 28);
  assert.equal(limits.weekly?.usedPercent, 76);
  assert.equal(limits.weekly?.resetsAt, Math.floor(Date.parse(resets_at)/1000));
  for (const bad of [null, { ...five_hour, utilization: -1 }, { ...five_hour, resets_at: 'bad' },
      { ...five_hour, resets_at: new Date(now-3000).toISOString() }]) {
    const partial = usageWindows({ ...data, rate_limits: { five_hour: bad, seven_day } });
    assert.equal(partial.fiveHour, null);
    assert.deepEqual(partial.weekly, limits.weekly);
  }
  assert.deepEqual(usageWindows({ ...data, rate_limits_available: false }), { fiveHour: null, weekly: null });
});

test('Claude: share the probe and keep the context available on SDK failure', async () => {
  const reader = new UsageReader();
  let calls = 0;
  const read = () => reader.read(async () => { calls++; return usageWindows(data); });
  await Promise.all([read(),read()]);
  assert.deepEqual(await read(), usageWindows(data));
  assert.equal(calls,1);
  assert.deepEqual(await new UsageReader().read(async () => { throw Error('unsupported'); }), { fiveHour:null, weekly:null });
});
