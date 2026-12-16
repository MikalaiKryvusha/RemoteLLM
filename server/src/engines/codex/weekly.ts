import { Rpc, type Launch } from './rpc.js';

type WindowInfo = { windowDurationMins?: number; usedPercent?: number; resetsAt?: number };
type Limits = { limitId?: string | null; primary?: WindowInfo | null; secondary?: WindowInfo | null };
type Response = { rateLimits?: Limits; rateLimitsByLimitId?: Record<string, Limits> | null };
type Weekly = { usedPercent: number; resetsAt: number };

function selectWindow(data: Response, minutes: number, now: number): Weekly | null {
  const limits = data?.rateLimitsByLimitId?.codex ?? data?.rateLimits;
  if (limits?.limitId != null && limits.limitId !== 'codex') return null;
  for (const w of [limits?.primary, limits?.secondary]) {
    if (w?.windowDurationMins !== minutes) continue;
    const { usedPercent, resetsAt } = w;
    if (typeof usedPercent !== 'number' || !Number.isFinite(usedPercent) || usedPercent < 0 || usedPercent > 100) continue;
    if (typeof resetsAt !== 'number' || !Number.isSafeInteger(resetsAt) || resetsAt * 1000 <= now ||
        resetsAt * 1000 > now + (minutes + 60) * 60_000) continue;
    return { usedPercent: Math.round(usedPercent), resetsAt };
  }
  return null;
}

export function codexWindows(data: Response, now = Date.now()) {
  return { weekly: selectWindow(data, 10080, now), fiveHour: selectWindow(data, 300, now) };
}

export async function readCodexUsage(run: Launch, cwd: string) {
  const rpc = new Rpc(run(cwd), ({ id }) => { if (id !== undefined) rpc.unsupported(id); });
  void rpc.done.catch(() => undefined);
  const timer = setTimeout(() => rpc.close(0), 6000);
  try {
    await rpc.initialize();
    return codexWindows(await rpc.call<Response>('account/rateLimits/read', {}));
  } finally {
    clearTimeout(timer);
    rpc.close(1000);
  }
}
