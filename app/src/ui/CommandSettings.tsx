import { Switch } from './Switch';
import { useState } from 'preact/hooks';
import { actions } from '../store';
import type { Chat } from '../types';
import { Sheet } from './common';

export function CommandSettings({ chat, onClose }: { chat: Chat; onClose: () => void }) {
  const [prefs, setPrefs] = useState(chat.confirmations ?? { double: true, scroll: true });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function save() {
    setBusy(true);
    try {
      await actions.setConfirmations(chat.id, prefs);
      onClose();
    } catch {
      setBusy(false);
      setError('Не удалось сохранить настройки проекта.');
    }
  }
  return (
    <Sheet title="Подтверждение команд" onClose={onClose}>
      <p class="sheet__note">Для всех чатов проекта. На выдачу постоянных разрешений эти настройки не влияют.</p>
      <div class="choice-list">
        {(['double', 'scroll'] as const).map(key => (
          <Switch key={key} checked={prefs[key]} disabled={busy}
            label={key === 'double' ? 'Дважды подтверждать команды' : 'Требовать прокрутку до конца'}
            hint={key === 'double'
              ? prefs.double ? 'После «Разрешить» откроется подтверждение.' : 'Одно нажатие сразу разрешит команду.'
              : prefs.scroll ? 'Просмотрите длинную команду до конца.' : 'Можно подтвердить без прокрутки.'}
            onChange={enabled => setPrefs({ ...prefs, [key]: enabled })}
          />
        ))}
      </div>
      {error && <p class="form-error" role="alert">{error}</p>}
      <div class="sheet__actions">
        <button type="button" class="btn" onClick={onClose}>Отмена</button>
        <button type="button" class="btn btn--primary" disabled={busy} onClick={save}>Применить</button>
      </div>
    </Sheet>
  );
}
