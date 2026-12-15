import type { StoredEntry } from './types';

type E<K extends StoredEntry['kind']> = Extract<StoredEntry, { kind: K }>;

/** Одно действие Claude: вызов инструмента, его результат и (если был) запрос разрешения. */
export type Action = {
  use: E<'tool_use'>;
  hook?: E<'hook'>;
  result?: E<'tool_result'>;
  permission?: E<'permission'>;
  outcome?: 'allow' | 'deny' | 'cancelled';
};

export type FeedItem =
  | { type: 'toolImages'; entry: E<'tool_result'>; generated: boolean }
  | { type: 'user'; entry: E<'user'> }
  | { type: 'assistant'; entry: E<'assistant'> }
  | { type: 'actions'; key: number; actions: Action[] }
  | { type: 'result'; entry: E<'result'> }
  | { type: 'note'; entry: E<'system'> | E<'error'> };

/**
 * Лента → элементы для показа. Подряд идущие действия собираются в одну группу,
 * результат и разрешение прикрепляются к своему действию.
 */
export function buildFeed(entries: StoredEntry[], codexPreviews?: boolean): FeedItem[] {
  const out: FeedItem[] = [];
  const byToolUse = new Map<string, Action>();
  const byHook = new Map<string, Action>();
  const byRequest = new Map<string, Action>();
  let group: Extract<FeedItem, { type: 'actions' }> | null = null;
  let lastAction: Action | null = null;

  for (const e of entries) {
    switch (e.kind) {
      case 'hook': {
        let action = byHook.get(e.runId);
        if (!action) {
          if (!group || !group.actions[0]?.hook) {
            group = { type: 'actions', key: e.seq, actions: [] };
            out.push(group);
          }
          action = { use: { kind: 'tool_use', seq: e.seq, at: e.at, name: 'Hook',
            summary: e.title || e.event, toolUseId: e.runId } };
          byHook.set(e.runId, action);
          group.actions.push(action);
        }
        // Запрос разрешения по-прежнему относится к последнему инструменту.
        action.hook = e;
        break;
      }
      case 'tool_use': {
        const action: Action = { use: e };
        if (!group || group.actions[0]?.hook) {
          group = { type: 'actions', key: e.seq, actions: [] };
          out.push(group);
        }
        group.actions.push(action);
        byToolUse.set(e.toolUseId, action);
        lastAction = action;
        break;
      }
      case 'tool_result': {
        const action = byToolUse.get(e.toolUseId);
        if (codexPreviews !== undefined && e.images?.length) {
          if (action) action.result = { ...e, images: undefined };
          const generated = action?.use.name === 'ImageGeneration';
          if (generated || codexPreviews) {
            group = null;
            out.push({ type: 'toolImages', entry: e, generated });
          }
        } else if (action) action.result = e;
        break;
      }
      case 'permission': {
        // Запрос приходит после вызова инструмента и до результата.
        const action = lastAction && !lastAction.permission && !lastAction.result ? lastAction : null;
        if (action) {
          action.permission = e;
          byRequest.set(e.requestId, action);
        }
        break;
      }
      case 'permission_answer': {
        const action = byRequest.get(e.requestId);
        if (action) action.outcome = e.outcome;
        break;
      }
      case 'user':
        group = null;
        out.push({ type: 'user', entry: e });
        break;
      case 'assistant':
        group = null;
        placeReply(out, { type: 'assistant', entry: e });
        break;
      case 'result':
        group = null;
        out.push({ type: 'result', entry: e });
        break;
      case 'system':
      case 'error':
        group = null;
        out.push({ type: 'note', entry: e });
        break;
    }
  }
  return out;
}

/** Открытые запросы разрешения чата — в порядке появления. */
export function pendingPermissions(entries: StoredEntry[] | undefined, ids: string[]): E<'permission'>[] {
  if (!entries || !ids.length) return [];
  const want = new Set(ids);
  // Событие ответа может прийти раньше обновления списка запросов чата.
  for (const e of entries) if (e.kind === 'permission_answer') want.delete(e.requestId);
  return entries.filter((e): e is E<'permission'> => e.kind === 'permission' && want.has(e.requestId));
}

// Меняем только порядок показа. Сохранённые seq нужны для дозагрузки записей.
// Уточнения до первого фрагмента и старые ответы без отметки остаются на месте.
export function placeReply(items: FeedItem[], reply: Extract<FeedItem, { type: 'assistant' }>) {
  const start = reply.entry.startedAfterSeq;
  let index = items.length;
  if (start !== undefined) {
    for (let i = items.length - 1; i >= 0; i--) {
      const item = items[i];
      if ((item.type === 'actions' ? item.key : item.entry.seq) <= start) break;
      if (item.type === 'user' && item.entry.delivery === 'steer') index = i;
    }
  }
  items.splice(index, 0, reply);
}
