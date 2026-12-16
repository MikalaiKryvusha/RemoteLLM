import type { SDKControlGetUsageResponse } from '@anthropic-ai/claude-agent-sdk';

type WindowInfo = { utilization: number | null; resets_at: string | null };
type Usage = Pick<SDKControlGetUsageResponse, 'rate_limits' | 'rate_limits_available'>;
function windowInfo(info: WindowInfo | null | undefined, now: number) {
  if (!info || typeof info.utilization !== 'number' || !Number.isFinite(info.utilization) ||
      info.utilization < 0 || info.utilization > 100 || !info.resets_at) return null;
  const resetsAt = Math.floor(Date.parse(info.resets_at) / 1000);
  if (!Number.isFinite(resetsAt) || resetsAt * 1000 <= now) return null;
  return { usedPercent: Math.round(info.utilization), resetsAt };
}

export function usageWindows(data?: Usage, now = Date.now()) {
  const limits = data?.rate_limits_available ? data.rate_limits : null;
  return {
    fiveHour: windowInfo(limits?.five_hour, now),
    weekly: windowInfo(limits?.seven_day, now),
  };
}
