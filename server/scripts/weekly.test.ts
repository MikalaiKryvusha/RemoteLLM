import assert from 'node:assert/strict';
import test from 'node:test';
import { spawn } from 'node:child_process';
import { UsageReader } from '../src/engines/usage.js';
import { codexWindows, readCodexUsage } from '../src/engines/codex/weekly.js';

const weeklyWindow = (data: Parameters<typeof codexWindows>[0], now?: number) => codexWindows(data, now).weekly;
const now = Date.now();
const resetsAt = Math.floor(now / 1000) + 3600;
const week = { windowDurationMins: 10080, usedPercent: 69, resetsAt };
const short = { windowDurationMins: 300, usedPercent: 3, resetsAt };

test('only the weekly Codex window is returned, in either slot', () => {
  const expected = { usedPercent: 69, resetsAt };
  assert.deepEqual(weeklyWindow({ rateLimits: { primary: week } }), expected);
  assert.deepEqual(weeklyWindow({ rateLimitsByLimitId: { codex: { primary: short, secondary: week } } }), expected);
  assert.equal(weeklyWindow({ rateLimits: { primary: short } }), null);
  assert.equal(weeklyWindow({ rateLimitsByLimitId: { other: { primary: week } } }), null);
  assert.equal(weeklyWindow({ rateLimits: { limitId: 'other', primary: week },
    rateLimitsByLimitId: { other: { primary: week } } }), null);
  assert.equal(weeklyWindow({ rateLimits: { primary: week } }, resetsAt * 1000), null);
  for (const usedPercent of [-1, 101, NaN, Infinity]) {
    assert.equal(weeklyWindow({ rateLimits: { primary: { ...week, usedPercent } } }), null);
  }
  for (const usedPercent of [0, 100]) {
    assert.equal(weeklyWindow({ rateLimits: { primary: { ...week, usedPercent } } })?.usedPercent, usedPercent);
  }
});

test('one CLI request serves concurrent chats without starting a thread', async () => {
  const reader = new UsageReader();
  let starts = 0;
  const run = () => {
    starts++;
    return spawn(process.execPath, ['-e', `
      require('node:readline').createInterface({input:process.stdin}).on('line',line=>{
        const {id,method}=JSON.parse(line);
        if (method==='initialized')return;
        if (!['initialize','account/rateLimits/read'].includes(method))process.exit(2);
        const result=method==='initialize'?{}:{rateLimits:{primary:${JSON.stringify(week)},secondary:${JSON.stringify(short)}}};
        console.log(JSON.stringify({id,result}));
      });
    `], { windowsHide: true });
  };
  const read = () => reader.read(() => readCodexUsage(run, process.cwd()));
  const [a,b] = await Promise.all([read(),read()]);
  assert.deepEqual(a, { weekly: { usedPercent: 69, resetsAt }, fiveHour: { usedPercent: 3, resetsAt } });
  assert.deepEqual(b,a);
  assert.deepEqual(await read(),a);
  assert.equal(starts,1);
});

test('Codex: only advertised limits apply, order does not matter', () => {
  for (const [primary,secondary] of [[week,short],[short,week]]) {
    const result = codexWindows({ rateLimitsByLimitId: { codex: { primary, secondary } } });
    assert.equal(result.fiveHour?.usedPercent,3);
    assert.equal(result.weekly?.usedPercent,69);
  }
  assert.equal(codexWindows({ rateLimits: { primary: week } }).fiveHour,null);
  assert.equal(codexWindows({ rateLimits: { primary: short } }).weekly,null);
  assert.equal(codexWindows({ rateLimits: { primary: short } },resetsAt*1000).fiveHour,null);
  assert.equal(codexWindows({ rateLimits: { primary: { ...short, windowDurationMins: 60 } } }).fiveHour,null);
});
