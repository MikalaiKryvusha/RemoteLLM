import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { api } from '../api';
import { qrSvg } from '../qr';
import { Sheet } from './common';

const prefix = 'remotellm:pair:1:';
const message = (err: unknown) => err instanceof Error ? err.message : 'Не удалось подключиться';
const seconds = (ms: number) => Math.ceil(ms / 1000);

export function Receiver() {
  const [id, setId] = useState('');
  const [state, setState] = useState<Awaited<ReturnType<typeof api.pairPoll>>>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const code = state?.qr?.code;
  const svg = useMemo(() => code && qrSvg(prefix + code), [code]);

  useEffect(() => {
    if (!id) return;
    let closed = false;
    let timer: number;
    const stop = () => {
      if (closed) return;
      closed = true;
      clearTimeout(timer);
      void api.pairClose(id).catch(() => {});
    };
    const hide = () => {
      if (document.hidden) {
        stop();
        setId('');
      }
    };
    async function poll() {
      try {
        const next = await api.pairPoll(id);
        if (closed) return;
        setState(next);
        timer = window.setTimeout(poll, 900);
      } catch (err) {
        if (!closed) {
          setError(message(err));
          setId('');
        }
      }
    }
    void poll();
    document.addEventListener('visibilitychange', hide);
    return () => {
      document.removeEventListener('visibilitychange', hide);
      stop();
    };
  }, [id]);

  async function enable() {
    setBusy(true);
    setError('');
    setState(undefined);
    try {
      setId((await api.pairEnable()).id);
    } catch (err) {
      setError(message(err));
    } finally {
      setBusy(false);
    }
  }

  return <div class="pair">
    {id ? <>
      <strong>{state ? `Приём включён · ${seconds(state.remaining)} с · Телефонов: ${state.count}` : 'Включаем приём…'}</strong>
      {state?.qr ? <>
        <div class="pair__number">Запрос {state.qr.number}</div>
        <div class="pair__qr" dangerouslySetInnerHTML={{ __html: svg! }} />
        <p class="sheet__note">Сверьте номер на телефоне. Одноразовый код действует ещё {seconds(state.qr.remaining)} с.</p>
        <button class="btn" onClick={() => api.pairDismiss(id, state.qr!.code).catch(err => setError(message(err)))}>Закрыть код</button>
      </> : <p class="sheet__note">На телефоне откройте этот сервер и нажмите «Сканировать QR-код». Оставьте это окно открытым.</p>}
      <button class="btn" onClick={() => setId('')}>Выключить приём</button>
    </> : <>
      <p class="sheet__note">На телефоне откройте этот сервер через HTTPS. Включите приём здесь, затем нажмите «Сканировать QR-код» на телефоне.</p>
      <button class="btn btn--primary" disabled={busy} onClick={enable}>Включить приём на 5 минут</button>
    </>}
    <p class="sheet__note">Телефон получит полный доступ ко всем чатам и проектам до перезапуска сервера. Подключайте только свои устройства.</p>
    {error && <p role="alert" class="form-error">{error}</p>}
  </div>;
}

export function Scanner({ onClose, onToken }: { onClose: () => void; onToken: (token: string) => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [number, setNumber] = useState('');
  const [left, setLeft] = useState(0);
  const [error, setError] = useState('');
  const [hint, setHint] = useState('');

  useEffect(() => {
    let stream: MediaStream | undefined;
    let phone = '';
    let stopped = false;
    let timer: number;
    let deadline: number;
    const stop = () => {
      stopped = true;
      clearInterval(timer);
      stream?.getTracks().forEach(track => track.stop());
      if (phone) {
        void api.pairCancel(phone).catch(() => {});
        phone = '';
      }
    };
    const hide = () => {
      if (document.hidden) {
        stop();
        onClose();
      }
    };
    async function scan() {
      try {
        if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia)
          throw new Error('Для камеры нужен браузер с доступом по HTTPS. Можно войти по токену.');
        stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'environment' } });
        if (stopped) return stop();
        const player = video.current!;
        player.srcObject = stream;
        await player.play();
        const { default: decode } = await import('jsqr');
        if (stopped) return;
        const request = await api.pairRequest();
        phone = request.phone;
        if (stopped) return stop();
        deadline = Date.now() + request.remaining;
        setNumber(request.number);
        setLeft(seconds(request.remaining));
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) throw new Error('Камера недоступна');
        timer = window.setInterval(async () => {
          if (stopped) return;
          const remaining = deadline - Date.now();
          if (remaining <= 0) {
            stop();
            setError('Срок действия кода истёк.');
            return;
          }
          setLeft(seconds(remaining));
          const size = Math.min(player.videoWidth, player.videoHeight);
          if (!size || player.readyState < 2) return;
          const width = Math.min(640, size);
          canvas.width = canvas.height = width;
          ctx.drawImage(player, (player.videoWidth - size) / 2, (player.videoHeight - size) / 2, size, size, 0, 0, width, width);
          const result = decode(ctx.getImageData(0, 0, width, width).data, width, width, { inversionAttempts: 'dontInvert' });
          if (!result) return;
          if (!result.data.startsWith(prefix) || !/^[\w-]{43}$/.test(result.data.slice(prefix.length))) {
            setHint('Нужен одноразовый QR-код из окна «Подключить телефон».');
            return;
          }
          clearInterval(timer);
          try {
            const response = await api.pairExchange(phone, result.data.slice(prefix.length));
            if (stopped) return;
            phone = '';
            stop();
            onToken(response.token);
          } catch (err) {
            if (!stopped) setError(message(err));
            stop();
          }
        }, 180);
      } catch (err) {
        if (!stopped) setError(err instanceof DOMException ? 'Не удалось открыть камеру. Проверьте разрешение или войдите по токену.' : message(err));
        stop();
      }
    }
    document.addEventListener('visibilitychange', hide);
    void scan();
    return () => {
      document.removeEventListener('visibilitychange', hide);
      stop();
    };
  }, [attempt]);

  return <Sheet title="Сканирование QR-кода" onClose={onClose}>
    <div class="pair">
      {error ? <>
        <p class="form-error" role="alert">{error}</p>
        <button class="btn btn--primary" onClick={() => {
          setError(''); setHint(''); setNumber(''); setAttempt(n => n + 1);
        }}>Попробовать ещё раз</button>
      </> : <>
        <video ref={video} class="pair__camera" muted playsInline autoPlay />
        {number && <div class="pair__number">Запрос {number} · {left} с</div>}
        <p class="sheet__note">{hint || 'Сверьте номер запроса и наведите камеру на QR-код на компьютере.'}</p>
      </>}
      <button class="btn" onClick={onClose}>Отмена</button>
    </div>
  </Sheet>;
}
