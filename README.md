<a name="russian"></a>

<p align="center"><img src="app/public/icon-192.png" width="80" height="80" alt=""></p>
<h2 align="center">RemoteLLM</h2>

<p align="center">
  <a href="#english"><img src="docs/readme/english.webp" width="122" alt="English"></a>
  &nbsp;
  <a href="#russian"><img src="docs/readme/russian.webp" width="122" alt="Русский"></a>
</p>

<p align="center">
  <b>Claude Code и Codex CLI с телефона</b><br>
  Форк <a href="https://github.com/JustTryingAI/RemoteLLM">JustTryingAI/RemoteLLM</a> для разработки и проверки изменений перед отправкой автору проекта.
</p>

<p align="center">
  <a href="server/README.md"><img src="docs/readme/node.webp" width="96" alt="Node.js 20+"></a>
  <a href="#pr-ru"><img src="docs/readme/prs.webp" width="76" alt="20 открытых PR"></a>
  <a href="LICENSE"><img src="docs/readme/license.webp" width="100" alt="Лицензия MIT"></a>
</p>

### 1. Как работает RemoteLLM

**1.1.** На телефоне вы выбираете проект и описываете задачу в чате. Claude Code или Codex CLI выполняет задачу в папке проекта на вашем компьютере.

**1.2.** Текст ответа появляется на экране телефона по мере того, как агент его пишет. Если агент запрашивает разрешение на выполнение команды или правку файла, вы можете разрешить действие или отказать. Работу агента можно остановить.

### 2. Как подключить телефон

**2.1.** Установите на компьютере Node.js 20 или новее и [запустите сервер][server] (в Windows откройте `remotellm.cmd`). При первом запуске сервер создаст `server/config.json`.

**2.2.** [Войдите в Claude Code][claude] или [настройте Codex CLI][codex]. На компьютере откройте `http://127.0.0.1:8787` и введите токен из `server/config.json`.

**2.3.** Подключите компьютер и телефон к одной сети Tailscale. На компьютере выполните `tailscale serve --bg 8787` (порт по умолчанию). В RemoteLLM откройте «Ещё → Подключить телефон → Показать QR-код». Отсканируйте код телефоном. Храните QR-код в тайне. Он содержит токен доступа.

**2.4.** Откройте «Ещё → Настройки → Звуковые оповещения». Включите звук и выберите сигнал и громкость для каждого события Codex. Браузер запомнит настройки. В фоновом режиме звук может прерываться.

<a name="pr-ru"></a>

### 3. Оригинал и форк

**3.1.** Ветка `main` повторяет [оригинал][base]. Ветка `develop` объединяет доработки форка для повседневной работы и тестирования.

**3.2.** Для каждой доработки открыт отдельный пулл-реквест (PR) в оригинальном проекте. Решение о включении изменений принимает автор RemoteLLM.

✅ Есть · ➖ Нет · 💡 [Открыто 20 PR][pulls] на 14 декабря 2026 года

| Возможность | Оригинал | Форк | PR |
|---|---|---|---|
| Чаты с Claude Code, история, остановка агента | ✅ | ✅ | — |
| Подключение телефона по QR-коду | ✅ | ✅ | — |
| Чаты с Codex CLI | ➖ | ✅ | 💡 [#3] |
| Список моделей | Для агента новых чатов | Для агента текущего чата | 💡 [#1] |
| Режимы работы и доступные действия | Общий список | Для каждого агента | 💡 [#2] |
| Сообщение во время работы агента | Очередь | Очередь или корректировка задачи в Codex | 💡 [#14] |
| Режимы «Авто в проекте» и «Авто» для Codex | ➖ | ✅ | 💡 [#15] |
| Доверие к хукам Codex и регистр буквы диска в Windows | ➖ | ✅ | 💡 [#13] |
| Запуски хуков Codex в ленте чата | ➖ | ✅ | 💡 [#28] |
| Сколько контекста осталось у Codex | ➖ | ✅ | 💡 [#21] |
| Просмотр изображений из инструментов Codex | ➖ | ✅ | 💡 [#23] |
| Звуковые оповещения о событиях Codex | ➖ | ✅ | 💡 [#29] |
| Подтверждение и прокрутка команд | Общие правила | Настройки проекта | 💡 [#20] |
| Обновление кнопки подтверждения при изменении размера блока команды | ➖ | ✅ | 💡 [#10] |
| Проверка, ждёт ли сервер решения по запросу, если чат обновился с задержкой | ➖ | ✅ | 💡 [#19] |
| Прокрутка длинного названия чата | ➖ | ✅ | 💡 [#17] |
| Закрытие нижних панелей жестом вниз | ➖ | ✅ | 💡 [#18] |
| «Выбрать всё» в Chrome в пределах одного сообщения | ➖ | ✅ | 💡 [#22] |
| Предпросмотр жеста «Назад» при открытой картинке | Могла повториться картинка | Экран чата | 💡 [#26] |
| Индикатор связи с компьютером | Статичный | Пульсирующий | 💡 [#24] |
| Переключатель с анимацией и управлением с клавиатуры | ➖ | ✅ | 💡 [#25] |
| Анимация выбора радиокнопки | ➖ | ✅ | 💡 [#27] |

❤️ Спасибо [JustTryingAI][author], автору RemoteLLM, за возможность с телефона работать с проектами на своём компьютере.

[Лицензия MIT](LICENSE) · © 2026 JustTryingAI

---

<a name="english"></a>

<p align="center"><img src="app/public/icon-192.png" width="80" height="80" alt=""></p>
<h2 align="center">RemoteLLM</h2>

<p align="center">
  <a href="#english"><img src="docs/readme/english.webp" width="122" alt="English"></a>
  &nbsp;
  <a href="#russian"><img src="docs/readme/russian.webp" width="122" alt="Русский"></a>
</p>

<p align="center">
  <b>Claude Code and Codex CLI on your phone</b><br>
  A fork of <a href="https://github.com/JustTryingAI/RemoteLLM">JustTryingAI/RemoteLLM</a> for developing and testing contributions to the original project.
</p>

<p align="center">
  <a href="server/README.md"><img src="docs/readme/node.webp" width="96" alt="Node.js 20+"></a>
  <a href="#pr-en"><img src="docs/readme/prs.webp" width="76" alt="20 open PRs"></a>
  <a href="LICENSE"><img src="docs/readme/license.webp" width="100" alt="MIT License"></a>
</p>

### 1. How RemoteLLM works

**1.1.** Pick a project on your phone and describe a task in chat. The agent works in the project folder on your computer.

**1.2.** You see the reply on your phone as the agent writes it. If the agent asks to run a command or edit a file, you can approve or deny the request. You can also stop the agent.

### 2. How to connect your phone

**2.1.** Install Node.js 20 or later on your computer and [start the server][server] (on Windows, run `remotellm.cmd`). The server creates `server/config.json` on first launch.

**2.2.** [Sign in to Claude Code][claude] or [set up Codex CLI][codex]. On your computer, open `http://127.0.0.1:8787` and enter the token from `server/config.json`.

**2.3.** Connect your computer and phone to the same Tailscale network. On your computer, run `tailscale serve --bg 8787` if you use the default port. In RemoteLLM, open “Ещё → Подключить телефон → Показать QR-код” (More → Connect phone → Show QR code). Scan the code with your phone. Keep it private because it contains your access token.

**2.4.** To enable sound, open “Ещё → Настройки → Звуковые оповещения” (More → Settings → Sound alerts). Choose a sound and volume for each event. This browser remembers your settings. Your browser may pause playback in the background.

<a name="pr-en"></a>

### 3. Upstream and fork

**3.1.** The `main` branch mirrors [upstream][base]. The `develop` branch brings the fork’s changes together for daily use and testing.

**3.2.** Each change has its own pull request (PR) in the original project. The author of RemoteLLM decides which changes to merge.

✅ Available · ➖ Unavailable · 💡 [20 open PRs][pulls] as of December 14, 2026

| Feature | Upstream | Fork | PR |
|---|---|---|---|
| Claude Code chats, history and stop button | ✅ | ✅ | — |
| Pairing by QR code | ✅ | ✅ | — |
| Codex CLI chats | ➖ | ✅ | 💡 [#3] |
| Model list | Agent for new chats | Agent in the current chat | 💡 [#1] |
| Modes and available actions | Shared list | Per agent | 💡 [#2] |
| Messages while the agent is working | Queue | Queue or steer the current task in Codex | 💡 [#14] |
| Codex automation modes for project access and full access | ➖ | ✅ | 💡 [#15] |
| Codex hook trust and drive letter case on Windows | ➖ | ✅ | 💡 [#13] |
| Codex hook runs in the chat feed | ➖ | ✅ | 💡 [#28] |
| Remaining context in Codex | ➖ | ✅ | 💡 [#21] |
| Image previews from Codex tools | ➖ | ✅ | 💡 [#23] |
| Sound alerts for Codex events | ➖ | ✅ | 💡 [#29] |
| Command confirmation and scrolling requirements | Shared rules | Per project | 💡 [#20] |
| Approval button updates when the command area resizes | ➖ | ✅ | 💡 [#10] |
| Permission status checks when chat updates lag | ➖ | ✅ | 💡 [#19] |
| Scrolling long chat titles | ➖ | ✅ | 💡 [#17] |
| Swipe down to dismiss bottom sheets | ➖ | ✅ | 💡 [#18] |
| “Select all” within one message in Chrome | ➖ | ✅ | 💡 [#22] |
| Back gesture preview in the image viewer | Could repeat the image | Chat screen | 💡 [#26] |
| Computer connection indicator | Static | Pulsing | 💡 [#24] |
| Animated toggle with keyboard support | ➖ | ✅ | 💡 [#25] |
| Animated radio buttons | ➖ | ✅ | 💡 [#27] |

❤️ Thanks to [JustTryingAI][author] for creating RemoteLLM so you can use your phone to work on projects on your own computer.

[MIT License](LICENSE) · © 2026 JustTryingAI

[base]: https://github.com/JustTryingAI/RemoteLLM/tree/b291a865dfda89bcf6962d4f1e5a9418b68456e9
[author]: https://github.com/JustTryingAI
[server]: server/README.md
[claude]: server/README.md#вход-в-claude
[codex]: server/README.md#codex-cli
[pulls]: https://github.com/JustTryingAI/RemoteLLM/pulls?q=is%3Apr+is%3Aopen+author%3AMikalaiKryvusha
[#1]: https://github.com/JustTryingAI/RemoteLLM/pull/1
[#2]: https://github.com/JustTryingAI/RemoteLLM/pull/2
[#3]: https://github.com/JustTryingAI/RemoteLLM/pull/3
[#10]: https://github.com/JustTryingAI/RemoteLLM/pull/10
[#13]: https://github.com/JustTryingAI/RemoteLLM/pull/13
[#14]: https://github.com/JustTryingAI/RemoteLLM/pull/14
[#15]: https://github.com/JustTryingAI/RemoteLLM/pull/15
[#17]: https://github.com/JustTryingAI/RemoteLLM/pull/17
[#18]: https://github.com/JustTryingAI/RemoteLLM/pull/18
[#19]: https://github.com/JustTryingAI/RemoteLLM/pull/19
[#20]: https://github.com/JustTryingAI/RemoteLLM/pull/20
[#21]: https://github.com/JustTryingAI/RemoteLLM/pull/21
[#22]: https://github.com/JustTryingAI/RemoteLLM/pull/22
[#23]: https://github.com/JustTryingAI/RemoteLLM/pull/23
[#24]: https://github.com/JustTryingAI/RemoteLLM/pull/24
[#25]: https://github.com/JustTryingAI/RemoteLLM/pull/25
[#26]: https://github.com/JustTryingAI/RemoteLLM/pull/26
[#27]: https://github.com/JustTryingAI/RemoteLLM/pull/27
[#28]: https://github.com/JustTryingAI/RemoteLLM/pull/28
[#29]: https://github.com/JustTryingAI/RemoteLLM/pull/29
