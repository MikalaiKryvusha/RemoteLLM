export type LimitWindow = { usedPercent: number; resetsAt: number };
export type AccountLimits = { weekly: LimitWindow | null; fiveHour: LimitWindow | null };

// По одному экземпляру на движок. Не сохраняем данные аккаунта на диске.
export class UsageReader {
  private cached?: AccountLimits;
  private until = 0;
  private pending?: Promise<AccountLimits>;

  read(probe: () => Promise<AccountLimits>): Promise<AccountLimits> {
    if (this.pending) return this.pending;
    if (this.cached && this.until > Date.now()) return Promise.resolve(this.cached);
    this.pending = Promise.resolve().then(probe)
      .catch(() => ({ fiveHour: null, weekly: null }))
      .then(result => {
        const { fiveHour, weekly } = result;
        this.cached = result;
        this.until = Math.min(Date.now() + (fiveHour || weekly ? 60000 : 3000),
          (weekly?.resetsAt ?? Infinity) * 1000, (fiveHour?.resetsAt ?? Infinity) * 1000);
        this.pending = undefined;
        return result;
      });
    return this.pending;
  }
}
