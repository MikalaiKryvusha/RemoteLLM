# RemoteLLM

<p align="center">
  <a href="#russian"><kbd> 🇷🇺 Русский </kbd></a> &nbsp;
  <a href="#english"><kbd> 🇬🇧 English </kbd></a>
</p>

<a name="russian"></a>

**Это форк [JustTryingAI/RemoteLLM][upstream].** Я создал его, чтобы участвовать в развитии оригинального проекта.

### 1. Для чего нужен RemoteLLM

**1.1.** RemoteLLM позволяет управлять ИИ-агентом с телефона. Вы выбираете проект, пишете задачу в чате, а агент выполняет её на ноутбуке в папке проекта.

**1.2.** Ответ появляется на экране телефона по мере того, как агент его пишет. Если агент запрашивает разрешение на выполнение команды или правку файла, вы можете разрешить действие или отказать. Работу агента можно остановить.

### 2. Как подключить телефон

**2.1.** Установите на ноутбуке Node.js 20 или новее. Для работы с Claude Code [войдите в свою учётную запись][claude]. Для работы с Codex [настройте Codex CLI][codex].

**2.2.** [Запустите сервер][server] (в Windows достаточно открыть `remotellm.cmd`). На ноутбуке откройте `http://127.0.0.1:8787` и введите токен из `server/config.json`.

**2.3.** Подключите ноутбук и телефон к одной сети Tailscale. На ноутбуке выполните `tailscale serve --bg 8787` (порт по умолчанию). В RemoteLLM откройте «Ещё → Подключить телефон → Показать QR-код». Отсканируйте код телефоном. Храните QR-код в тайне. Он содержит токен доступа.

**2.4.** Откройте «Ещё → Настройки → Звуковые оповещения». Включите звук и выберите сигнал и громкость для каждого события Codex. Браузер запомнит настройки. В фоновом режиме звук может прерываться.

### 3. Мой вклад в RemoteLLM

**3.1.** Я [Криник][krinik]. Пользуюсь этим форком и проверяю в нём свои доработки. Каждую из них предлагаю автору RemoteLLM отдельным пулл-реквестом (PR). Автор решает, какие изменения войдут в оригинальный проект.

**3.2.** В ветке `develop` собраны мои доработки. Ветка `main` повторяет [оригинал][base]. Сравнение на 14 декабря 2026 года.

✅ Есть · ➖ Нет · 💡 [Открыто 20 PR][pulls]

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
| Жест «Назад» из просмотра картинки | Чат мог не появиться в предпросмотре | Чат сохраняется до открытия картинки | 💡 [#26] |
| Индикатор связи с ноутбуком | Статичный | Пульсирующий | 💡 [#24] |
| Переключатель с анимацией и управлением с клавиатуры | ➖ | ✅ | 💡 [#25] |
| Анимация выбора радиокнопки | ➖ | ✅ | 💡 [#27] |

❤️ Спасибо [JustTryingAI][author], автору RemoteLLM, за возможность работать с проектами на ноутбуке прямо с телефона.

[Лицензия MIT](LICENSE) · © 2026 JustTryingAI

---

<a name="english"></a>

<p align="center">
  <a href="#russian"><kbd> 🇷🇺 Русский </kbd></a> &nbsp;
  <a href="#english"><kbd> 🇬🇧 English </kbd></a>
</p>

**This is a fork of [JustTryingAI/RemoteLLM][upstream].** I created it to contribute to the original project.

### 1. What RemoteLLM does

**1.1.** RemoteLLM lets you control an AI coding agent from your phone. Pick a project and describe a task in chat. The agent works in the project folder on your laptop.

**1.2.** You see the reply on your phone as the agent writes it. If the agent asks to run a command or edit a file, you can approve or deny the request. You can also stop the agent.

### 2. How to connect your phone

**2.1.** Install Node.js 20 or later on your laptop. [Sign in to Claude Code][claude] or [set up Codex CLI][codex].

**2.2.** [Start the server][server] (on Windows, run `remotellm.cmd`). On your laptop, open `http://127.0.0.1:8787` and enter the token from `server/config.json`.

**2.3.** Connect your laptop and phone to the same Tailscale network. On your laptop, run `tailscale serve --bg 8787` if you use the default port. In RemoteLLM, open “Ещё → Подключить телефон → Показать QR-код” (More → Connect phone → Show QR code). Scan the code with your phone. Keep it private because it contains your access token.

**2.4.** To enable sound, open “Ещё → Настройки → Звуковые оповещения” (More → Settings → Sound alerts). Choose a sound and volume for each event. This browser remembers your settings. Your browser may pause playback in the background.

### 3. My contributions to RemoteLLM

**3.1.** I’m [Krinik][krinik]. I use this fork myself and test my changes here. I send each change to the author of RemoteLLM as a separate pull request (PR). The author decides which changes to merge.

**3.2.** The `develop` branch includes my changes. The `main` branch mirrors [upstream][base]. The comparison below is current as of December 14, 2026.

✅ Available · ➖ Unavailable · 💡 [20 open PRs][pulls]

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
| Back gesture in the image viewer | Preview could miss the chat | Chat saved before the image opens | 💡 [#26] |
| Laptop connection indicator | Static | Pulsing | 💡 [#24] |
| Animated toggle with keyboard support | ➖ | ✅ | 💡 [#25] |
| Animated radio buttons | ➖ | ✅ | 💡 [#27] |

❤️ Thank you, [JustTryingAI][author], for building RemoteLLM so I can work on my projects from my phone.

[MIT License](LICENSE) · © 2026 JustTryingAI

[upstream]: https://github.com/JustTryingAI/RemoteLLM
[base]: https://github.com/JustTryingAI/RemoteLLM/tree/b291a865dfda89bcf6962d4f1e5a9418b68456e9
[author]: https://github.com/JustTryingAI
[krinik]: https://github.com/MikalaiKryvusha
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
