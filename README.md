<a name="russian"></a>

<p align="center"><img src="app/public/icon-192.png" width="80" height="80" alt=""></p>
<h2 align="center">RemoteLLM</h2>

<p align="center">
  <a href="#english"><img src="docs/readme/english.webp" width="122" alt="English"></a>
  &nbsp;
  <a href="#russian"><img src="docs/readme/russian.webp" width="122" alt="Русский"></a>
</p>

<p align="center">
  <b>Вайбкодинг в браузере с Codex CLI и Claude Code</b><br>
  Форк <a href="https://github.com/JustTryingAI/RemoteLLM">JustTryingAI/RemoteLLM</a> для разработки и проверки изменений перед отправкой автору проекта.
</p>

<p align="center">
  <a href="server/README.md"><img src="docs/readme/node.webp" width="96" alt="Node.js 20+"></a>
  <a href="#pr-ru"><img src="docs/readme/prs.webp" width="76" alt="Открытых PR: 3"></a>
  <a href="LICENSE"><img src="docs/readme/license.webp" width="100" alt="Лицензия MIT"></a>
</p>

[Карта экранов KUIPS](https://mikalaikryvusha.github.io/RemoteLLM/) · [Попробовать настройки и жесты](https://mikalaikryvusha.github.io/RemoteLLM/projects.html?settings)

[Макеты для телефона, планшета и компьютера](https://mikalaikryvusha.github.io/RemoteLLM/adaptive-map.html) · [Изменить ширину окна и попробовать](https://mikalaikryvusha.github.io/RemoteLLM/adaptive.html)

### 1. Что даёт RemoteLLM

**1.1.** **Вайбкодинг в браузере.** RemoteLLM — кроссплатформенная система для разработки ПО с ИИ-агентами. Открыть проект можно хоть с телефона, хоть с другого компьютера, хоть с холодильника. Достаточно совместимого браузера и доступа к серверу.

**1.2.** **Работа на своём компьютере.** Ваш личный компьютер служит сервером для сайта RemoteLLM. На нём агент правит файлы проекта, выполняет команды и запускает тесты. На устройстве, с которого вы открыли сайт, устанавливать среду разработки не нужно.

**1.3.** **Два провайдера ИИ.** Форк поддерживает флагманские инструменты **Codex CLI от OpenAI** и **Claude Code от Anthropic**. Когда на компьютере выполнен вход в оба, агента для каждого нового чата выбираем прямо в форме. Агент по умолчанию задан в [настройках сервера][engines]. В окне «Ещё → Агенты» видны версии, вход и обновления.

**1.4.** **Управление из чата.** Вы описываете задачу, следите за ответом по мере его появления и можете остановить работу. Когда агент запрашивает разрешение на команду или правку файла, решение можно принять прямо в браузере.

**1.5.** **Удобство в повседневной работе (QoL).** В чате Codex можно уточнить задачу на ходу, увидеть, сколько контекста осталось, и настроить звуковые оповещения. Например, сигнал о запросе разрешения позволяет отвлечься от экрана, пока агент работает.

**1.6.** **Открытый исходный код.** Проект доступен по [лицензии MIT](LICENSE). Два активных участника проекта, автор RemoteLLM и автор форка, сами разрабатывают ПО с помощью вайбкодинга. Форк объединяет полезные для них возможности, которые, по их опыту, редко встречаются вместе.

### 2. Как подключиться

**2.1.** Установите на основном компьютере Node.js 20 или новее и [запустите сервер][server] (в Windows откройте `remotellm.cmd`). При первом запуске сервер создаст `server/config.json`.

**2.2.** [Войдите в Claude Code][claude] или [настройте Codex CLI][codex]. На компьютере откройте `http://127.0.0.1:8787` и введите токен из `server/config.json`.

**2.3.** Для доступа с другого устройства подключите оба устройства к одной сети Tailscale. На основном компьютере выполните `tailscale serve --bg 8787` (порт по умолчанию). В браузере второго устройства откройте адрес, который покажет Tailscale, и введите токен.

**2.4.** Чтобы подключить телефон без ввода токена, откройте на компьютере «Ещё → Устройства → Подключить устройство» и наведите обычную камеру телефона на QR-код. Код действует минуту. Для следующего устройства покажите новый.

Каждое устройство получает свой ключ и доступ ко всем проектам и чатам. Ключи сохраняются после перезапуска сервера. Потерянное устройство можно отключить в том же списке.

**2.5.** Откройте «Ещё → Настройки → Звуковые оповещения». Включите звук и выберите сигнал и громкость для каждого события в чатах Claude и Codex. Браузер запомнит настройки. В фоновом режиме звук может прерываться.

<a name="pr-ru"></a>

### 3. Оригинал и форк

**3.1.** Ветка `develop` объединяет доработки форка для повседневной работы. В таблице ниже они сопоставлены с [оригиналом](https://github.com/JustTryingAI/RemoteLLM/tree/d79802d) на 30 декабря 2026 года.

#### Ветки и обсуждения

[Сборка форка][rebased] включает [main автора][base] и две ветки: [режим сообщений](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-steer) и [хуки проекта](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-hooks) в чатах Claude. Остальной код сборки совпадает с main автора.

| Возможность | Ветка и код | Обсуждение |
|---|---|---|
| При отправке чат переходит вниз или сохраняет место чтения. Режим выбирается в «Ещё → Настройки» | [pr/chat-scroll](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-scroll) · [b3ae041](https://github.com/MikalaiKryvusha/RemoteLLM/commit/b3ae041) | Открыт [#130](https://github.com/JustTryingAI/RemoteLLM/pull/130) · [#124](https://github.com/JustTryingAI/RemoteLLM/issues/124) |
| Скрепка, навыки и отправка по центру поля от одной до пяти строк | [pr/composer-align](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/composer-align) · [a07c3e5](https://github.com/MikalaiKryvusha/RemoteLLM/commit/a07c3e5) | [#125](https://github.com/JustTryingAI/RemoteLLM/issues/125) |
| Скрепка открывает «Фото и видео» и «Файл». Агент получает доступ к оригиналу любого типа на компьютере | [pr/chat-files](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-files) · [cff181c](https://github.com/MikalaiKryvusha/RemoteLLM/commit/cff181c) | [#126](https://github.com/JustTryingAI/RemoteLLM/issues/126) |
| Занятый агент читает письмо другого агента на ближайшем шаге работы и отвечает сразу | [pr/letters-now](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/letters-now) · [dc9baed](https://github.com/MikalaiKryvusha/RemoteLLM/commit/dc9baed) | Открыт [#128](https://github.com/JustTryingAI/RemoteLLM/pull/128) · [#122](https://github.com/JustTryingAI/RemoteLLM/issues/122) |
| Письма между агентами в ленте свёрнуты до подписи и раскрываются нажатием. В чатах видно только, что письмо ушло или пришло, строк «ответа не будет» нет | [pr/stopping-status](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/stopping-status) · [e6284ad](https://github.com/MikalaiKryvusha/RemoteLLM/commit/e6284ad) | ✅ [#118](https://github.com/JustTryingAI/RemoteLLM/pull/118) |
| Хук или команда Codex, которые шли в момент «Стоп», больше не крутятся «Выполняется» | [pr/hook-end](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/hook-end) · [1d5e15f](https://github.com/MikalaiKryvusha/RemoteLLM/commit/1d5e15f) | Открыт [#129](https://github.com/JustTryingAI/RemoteLLM/pull/129) · [#123](https://github.com/JustTryingAI/RemoteLLM/issues/123) |
| Сообщения доходят при плохой связи и выполняются один раз, рядом время написания | [pr/delivery](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/delivery) · [3137f3f](https://github.com/MikalaiKryvusha/RemoteLLM/commit/3137f3f) | ✅ [#120](https://github.com/JustTryingAI/RemoteLLM/pull/120) · [#80](https://github.com/JustTryingAI/RemoteLLM/issues/80) |
| Короткие названия новых чатов по смыслу, длинные ползут в списке | [pr/chat-titles](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-titles) · [de172fe](https://github.com/MikalaiKryvusha/RemoteLLM/commit/de172fe) | ✅ [#119](https://github.com/JustTryingAI/RemoteLLM/pull/119) · [#117](https://github.com/JustTryingAI/RemoteLLM/issues/117) |
| Агенты переписываются между чатами: Claude → Codex, Codex → Claude, Codex → Codex | [pr/agent-messages](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/agent-messages) · [c9b26b2](https://github.com/MikalaiKryvusha/RemoteLLM/commit/c9b26b2) | ✅ [#116](https://github.com/JustTryingAI/RemoteLLM/pull/116) |
| Ходы Codex, которые начала другая программа, и их запросы разрешений видны в чате | [pr/codex-external-turns](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/codex-external-turns) · [8ac9e66](https://github.com/MikalaiKryvusha/RemoteLLM/commit/8ac9e66) | ✅ [#115](https://github.com/JustTryingAI/RemoteLLM/pull/115) |
| «Выбрать всё» выделяет одно сообщение, указатели стоят у его краёв | [pr/select-all-handles](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/select-all-handles) · [ca5ecd7](https://github.com/MikalaiKryvusha/RemoteLLM/commit/ca5ecd7) | ✅ [#114](https://github.com/JustTryingAI/RemoteLLM/pull/114) |
| Выбор Codex или Claude для каждого нового чата | [pr/agent-choice](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/agent-choice) · [11e63fc](https://github.com/MikalaiKryvusha/RemoteLLM/commit/11e63fc3f384afb90b40b061447eb286beb54f33) | ✅ [#98](https://github.com/JustTryingAI/RemoteLLM/pull/98) |
| Уровень рассуждений Persistent для Codex, кнопка «∞» рядом со шкалой | [pr/persistent-effort](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/persistent-effort) · [124c21a](https://github.com/MikalaiKryvusha/RemoteLLM/commit/124c21adcd235ab5487f7e09c68e178694c3c446) | ✅ [#99](https://github.com/JustTryingAI/RemoteLLM/pull/99) |
| Окно «Агенты»: версии Codex и Claude Code, вход и обновления | [pr/agents-window](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/agents-window) · [35f1b7f](https://github.com/MikalaiKryvusha/RemoteLLM/commit/35f1b7f04015a9843222bd14fdd9be33260c78e8) | ✅ [#100](https://github.com/JustTryingAI/RemoteLLM/pull/100) |
| Заполненность контекста Claude обновляется во время ответа | [pr/claude-live-context](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-live-context) · [1dfa0c5](https://github.com/MikalaiKryvusha/RemoteLLM/commit/1dfa0c5d929e4e3a458c7dc60f1946551cae7de9) | ✅ [#105](https://github.com/JustTryingAI/RemoteLLM/issues/105) |
| Одна настройка индикаторов в шапке чата для Codex и Claude, раздел «Индикаторы» в настройках | [pr/indicator-settings](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/indicator-settings) · [b7a99b5](https://github.com/MikalaiKryvusha/RemoteLLM/commit/b7a99b55d8f1aaeff5669e6b8f2255260c6ec1b1) | ✅ [#106](https://github.com/JustTryingAI/RemoteLLM/issues/106) |
| Ряд проектов на телефоне и планшете листается колесом мыши | [pr/projects-wheel](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/projects-wheel) · [462b51c](https://github.com/MikalaiKryvusha/RemoteLLM/commit/462b51c216b4f541da1c512661e0c77c7705d9e0) | ✅ [#107](https://github.com/JustTryingAI/RemoteLLM/issues/107) |
| В чатах Claude режим сообщений «Поставить в очередь» или «Скорректировать» меняется во время работы агента | [pr/claude-steer](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-steer) · [1d78594](https://github.com/MikalaiKryvusha/RemoteLLM/commit/1d78594) | ✅ [#110](https://github.com/JustTryingAI/RemoteLLM/pull/110) |
| Реплики и ответы Claude во время работы видны в ленте | [pr/claude-narration](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-narration) · [344aece](https://github.com/MikalaiKryvusha/RemoteLLM/commit/344aece6fd99a128b517911105b43a9c1c905735) | ✅ [#108](https://github.com/JustTryingAI/RemoteLLM/issues/108) |
| Хуки Claude: список в меню чата, запуски в ленте и общий переключатель проекта | [pr/claude-hooks](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-hooks) · [0a85990](https://github.com/MikalaiKryvusha/RemoteLLM/commit/0a85990) | ✅ [#111](https://github.com/JustTryingAI/RemoteLLM/pull/111) |
| Изображения, которые смотрит Claude, стоят в ленте отдельно от свёрнутых действий | [pr/claude-images](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-images) · [337fee2](https://github.com/MikalaiKryvusha/RemoteLLM/commit/337fee29063a2c198c7aad6c72bd13e82a017d78) | ✅ [#103](https://github.com/JustTryingAI/RemoteLLM/issues/103) |
| Полоса прокрутки на телефоне не закрывает карточки и кнопки в листах | [pr/sheet-scrollbar](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/sheet-scrollbar) · [ed609de](https://github.com/MikalaiKryvusha/RemoteLLM/commit/ed609de280bad84436ce89e84bb101d41fe17f72) | ✅ [#102](https://github.com/JustTryingAI/RemoteLLM/issues/102) |
| Прокрутка длинного имени проекта, кнопка «+» остаётся на месте | [pr/project-title-scroll](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/project-title-scroll) · [8ed9814](https://github.com/MikalaiKryvusha/RemoteLLM/commit/8ed981456c113cc21a953ee02f1fc9745c8bc8d3) | ✅ [#95](https://github.com/JustTryingAI/RemoteLLM/pull/95) |
| Выбор и запуск навыков Codex и Claude из чата | [pr/chat-skills](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-skills) · [5e8cf25](https://github.com/MikalaiKryvusha/RemoteLLM/commit/5e8cf250e6d61a56abc18ff85b6ea129287f5892) | ✅ [#96](https://github.com/JustTryingAI/RemoteLLM/pull/96) |
| Модель, уровень рассуждений и режим разрешений последнего созданного чата | [pr/chat-defaults](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-defaults) · [f4a19a9](https://github.com/MikalaiKryvusha/RemoteLLM/commit/f4a19a905cd4184630022af155ba3df9d4defb4a) | ✅ [#97](https://github.com/JustTryingAI/RemoteLLM/pull/97) |
| [Готовые изображения](docs/after-60/attachment-return.webp) остаются в черновике своего чата при переключении в той же вкладке до отправки, удаления, выхода или перезагрузки. | [pr/attachment-drafts][drafts-branch] · [Код][drafts-code] | ✅ [#67] |
| После щелчка вне карточки контекста рамка фокуса исчезает. [Escape возвращает фокус](docs/after-60/context-escape.webp) на индикатор. | [pr/context-focus][focus-branch] · [Код][focus-code] | ✅ [#68] |
| В Windows проверка хуков находит Codex CLI, установленный через npm. [Результаты проверки](docs/after-69/hooks-npm.webp) | [pr/hooks-npm][npm-branch] · [Код][npm-code] | ✅ [#70] |
| В карточке хука видны событие, итог и число сообщений. [Передача контекста](docs/hook-runs/run-0.webp) · [Ошибка](docs/hook-runs/run-1.webp) · [Старая запись](docs/hook-runs/run-3.webp) | [pr/hook-run-details][run-branch] · [Код][run-code] | ✅ [#62] · [#59][run-issue] |
| Вход по одноразовому QR-коду и отдельный ключ для каждого устройства. Автор сделал его по мотивам предложения из #58. | [#94](https://github.com/JustTryingAI/RemoteLLM/pull/94) | ✅ [#58][qr-issue] |
| В интерфейсе, подсказках и документации устройство с агентом называется компьютером. [Экран подключения](docs/computer/after.webp) | [pr/computer-wording][computer-branch] · [Код][computer-code] | ✅ [#61] · [#57][computer-issue] |
| Откройте ссылку из чата или выберите «Меню чата → Открыть файл». Читайте Markdown, переключайтесь на исходный текст, ищите по документу и скачивайте оригинал. Доступны файлы явно настроенных проектов. | [pr/reader-84][project-reader-branch] · [Код][project-reader-code] | ✅ [#87] · [#46][project-reader-issue] |
| Уточнение во время ответа остаётся под ним и после перезагрузки. Codex обрабатывает его между шагами. Если ответ прерван, уже полученный фрагмент остаётся в истории с пометкой. | [pr/chat-steer][codex-steering-branch] · [Код][codex-steering-code] | ✅ [#14] · [#47][codex-steering-issue] |
| В настройках выберите, откуда сохранять изображения после просмотра Codex. По умолчанию доступны текущий проект и разрешённые папки. При выборе всех локальных изображений в истории чата могут остаться личные снимки. | [pr/tool-images][image-scope-branch] · [Код][image-scope-code] | ✅ [#23] · [#48][image-scope-issue] |
| Цитаты и блоки кода можно [развернуть](docs/message-blocks/quote.gif) или [скопировать целиком](docs/message-blocks/python.gif) даже в свёрнутом виде. В длинном раскрытом блоке вторая кнопка копирования доступна внизу. | [pr/message-blocks][blocks-branch] · [Код][blocks-code] | ✅ [#55] · [#49][blocks-issue] |
| Для автоматически найденных проектов Codex использует регистр диска из корня поиска. [Список хуков](docs/hook-trust/list.webp) и [карточка команды](docs/hook-trust/details.webp) показывают путь сессии. Изменения доверия действуют со следующего хода в том же чате. | [pr/windows-hook-path][hook-trust-branch] · [Код][hook-trust-code] | ✅ [#13] · [#12][hook-trust-issue] |
| Fast ускоряет генерацию в выбранном чате Codex и может расходовать больше лимита. Доступность зависит от модели и плана. | [pr/chat-fast][fast-branch] · [Код][fast-code] | ✅ [#65] · [#44][fast-issue] |
| Уровень рассуждений можно выбрать на широкой шкале над списком моделей. Строки без описания компактнее. У списка своя полоса прокрутки. | [pr/effort-slider][effort-branch] · [Код][effort-code] | ✅ [#54] · [#43][effort-issue] |
| Рядом с сообщением видны время и кнопка копирования. Текст копируется с разметкой и переносами строк. | [pr/message-time-copy][copy-branch] · [Код][copy-code] | ✅ [#56] · [#42][copy-issue] |
| Стрелка возвращает из звуковых оповещений в настройки. Из настроек можно вернуться в «Ещё». | [pr/settings-back][nav-branch] · [Код][nav-code] | ✅ [#64] · [#41][nav-issue] |
| Можно выбрать, отправляет Enter сообщение или добавляет новую строку. Без явного выбора Enter на телефоне и планшете переносит строку, на компьютере отправляет сообщение. | [pr/message-keys][keys-branch] · [Код][keys-code] | ✅ [#71] · [#40][keys-issue] |
| Шесть вариантов фанфар и «Герой» для уведомлений. У каждого события свой звук и громкость. | [pr/fanfares][sounds-branch] · [Код][sounds-code] | ✅ [#53] · [#38][sounds-issue] |
| Небольшая прокрутка вверх приостанавливает движение ленты во время ответа. Кнопка возвращает к последнему сообщению. | [pr/scroll-pause][scroll-branch] · [Код][scroll-code] | ✅ [#63] · [#39][scroll-issue] |
| Картинки из Markdown помещаются внутри сообщения и открываются на весь экран по нажатию. | [pr/markdown-image-width][image-branch] · [Код][image-code] | ✅ [#52] · [#37][image-issue] |
| [Ссылки из собственных сообщений](docs/small/links.webp) открываются в новой вкладке. Копирование сохраняет исходный текст. | [pr/user-links][links-branch] · [Код][links-code] | ✅ [#78] |
| [Автоматический выбор индикатора][weekly-card] для Claude и Codex. При смене чата кольца сохраняют размер и используют общую плавную цветовую шкалу. При одном периоде расход и контекст в одной кнопке. При двух периодах контекст слева, лимиты справа. [Настройки][usage-settings] | [pr/adaptive-indicators][weekly-branch] · [Код][weekly-code] | ✅ [#90] · [#82][weekly-issue] |
| После отправки курсор остаётся в поле сообщения. [Можно сразу писать дальше][focus-shot]. | [pr/keep-composer-focus][focus-branch] · [Код][focus-code] | ✅ [#91] |
| На телефоне [названию чата доступно больше места][header-shot]. На планшете и компьютере увеличены отступы по краям шапки. | [pr/compact-chat-header][compact-branch] · [Код][compact-code] | ✅ [#86] |
| После простоя чата Codex фоновая задача может продолжать работу. Если прежний процесс ещё закрывается, через две секунды ожидания [текст остаётся в поле ввода](docs/idle-send/draft.webp). | [pr/idle-send-84][idle-branch] · [Код][idle-code] | ✅ [#88] · [#80][idle-issue] |
| Широкую таблицу можно прокрутить [от первого](docs/small/left.webp) [до последнего столбца](docs/small/right.webp) внутри сообщения. | [pr/markdown-tables][tables-branch] · [Код][tables-code] | ✅ [#79] |
| На компьютере проекты, список чатов и переписка открываются рядом. При выборе проекта открывается верхний чат. Боковые панели можно свернуть. На планшете остаются две области, на телефоне одна. | [pr/adaptive-workspace][wide-branch] · [Код][wide-code] | ✅ [#77] · [#36][wide-issue] |
| «Работают» и «Ждут тебя» показывают число чатов с учётом выбранного проекта и поиска. | [pr/chat-filter-counts][counts-branch] · [Код][counts-code] | ✅ [#51] · [#34][counts-issue] |
| На значках проектов видны работа агента, запрос действия и завершённая работа. Индикаторы можно отключить в настройках. [Пояснения цветов](docs/after-69/legend.webp) | [pr/project-indicators][dots-branch] · [Код][dots-code] | ✅ [#72] · [#35][dots-issue] |

[Компьютер](docs/adaptive-75/desktop.webp) · [Свёрнутые панели](docs/adaptive-75/folded.webp) · [Планшет](docs/adaptive-75/tablet.webp) · [Телефон](docs/adaptive-75/phone.webp) · [Тёмная тема](docs/adaptive-75/dark.webp)

#### Реализовано автором в [#74](https://github.com/JustTryingAI/RemoteLLM/pull/74)

Панель выбора звуков и источников изображений, а также кольцо контекста Claude.

[Нижняя панель выбора][select-demo] с поиском по звукам и пояснениями к источникам изображений. Это интерактивный макет с тестовыми данными. [Сравнить три варианта в KUIPS][select-map] · [Код макета][select-code] · [Обсуждение #45][select-issue]

#### Сравнение возможностей

**3.2.** Автор принял 58 PR, включая #118–120. Шесть предложений (#102, #103, #105–108) он взял прямо из веток форка. [Отчёт о ребейзе #127][reportd7] · [Предыдущий отчёт #121][report56]

✅ Есть · [3 открытых PR][pulls] на 30 декабря 2026 года

| Возможность | Оригинал | Форк | PR |
|---|---|---|---|
| Чаты с Claude Code, история, остановка агента | ✅ | ✅ | — |
| Подключение устройств по одноразовому QR-коду | ✅ | ✅ | [#94](https://github.com/JustTryingAI/RemoteLLM/pull/94) |
| Выбор Codex или Claude для каждого нового чата | В форме нового чата | В форме нового чата | ✅ [#98](https://github.com/JustTryingAI/RemoteLLM/pull/98) |
| Уровень рассуждений Persistent для Codex | ✅ | ✅ | ✅ [#99](https://github.com/JustTryingAI/RemoteLLM/pull/99) |
| Версии агентов, вход и обновления | ✅ | ✅ | ✅ [#100](https://github.com/JustTryingAI/RemoteLLM/pull/100) |
| Чаты с Codex CLI | ✅ | ✅ | ✅ [#3] |
| Список моделей | Для агента текущего чата | Для агента текущего чата | ✅ [#1] |
| Режимы работы и доступные действия | Для каждого агента | Для каждого агента | ✅ [#2] |
| Сообщение во время работы агента | Очередь или корректировка задачи в Codex и Claude | Очередь или корректировка задачи в Codex и Claude | ✅ [#14] · [#110](https://github.com/JustTryingAI/RemoteLLM/pull/110) |
| Переписка агентов Claude и Codex между чатами | ✅ | В ветке [pr/agent-messages](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/agent-messages) | ✅ [#116](https://github.com/JustTryingAI/RemoteLLM/pull/116) |
| Письма агентов в ленте свёрнуты до подписи | ✅ | В ветке [pr/stopping-status](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/stopping-status) | ✅ [#118](https://github.com/JustTryingAI/RemoteLLM/pull/118) |
| Короткие названия новых чатов по смыслу | ✅ | В ветке [pr/chat-titles](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-titles) | ✅ [#119](https://github.com/JustTryingAI/RemoteLLM/pull/119) |
| Сообщение доходит один раз, даже если связь пропадала | ✅ | В ветке [pr/delivery](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/delivery) | ✅ [#120](https://github.com/JustTryingAI/RemoteLLM/pull/120) |
| Ходы Codex, начатые другой программой | ✅ | В ветке [pr/codex-external-turns](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/codex-external-turns) | ✅ [#115](https://github.com/JustTryingAI/RemoteLLM/pull/115) |
| Режимы «Авто в проекте» и «Авто» для Codex | ✅ | ✅ | ✅ [#15] |
| Доверие к хукам Codex и регистр буквы диска в Windows | ✅ | ✅ | ✅ [#13] |
| Запуски хуков Codex в ленте чата | ✅ | ✅ | ✅ [#28] |
| Список хуков Claude, запуски в ленте и переключатель проекта | ✅ | ✅ | ✅ [#111](https://github.com/JustTryingAI/RemoteLLM/pull/111) |
| Остаток контекста Claude и Codex | ✅ | ✅ | ✅ [#21] · [#74] |
| Просмотр изображений из инструментов Codex | ✅ | ✅ | ✅ [#23] |
| Изображения, которые смотрит Claude, в ленте чата | ✅ | ✅ | ✅ [#103](https://github.com/JustTryingAI/RemoteLLM/issues/103) |
| Звуковые оповещения для Claude и Codex | ✅ | ✅ | ✅ [#29] |
| Подтверждение и прокрутка команд | Настройки проекта | Настройки проекта | ✅ [#20] |
| Обновление кнопки подтверждения при изменении размера блока команды | ✅ | ✅ | ✅ [#10] |
| Проверка, ждёт ли сервер решения по запросу, если чат обновился с задержкой | ✅ | ✅ | ✅ [#19] |
| Прокрутка длинного названия чата | ✅ | ✅ | ✅ [#17] |
| Закрытие нижних панелей жестом вниз | ✅ | ✅ | ✅ [#18] |
| «Выбрать всё» в Chrome в пределах одного сообщения | ✅ | ✅ | ✅ [#22]. Указатели у краёв сообщения: ✅ [#114](https://github.com/JustTryingAI/RemoteLLM/pull/114) |
| Предпросмотр жеста «Назад» при открытой картинке | Экран чата | Экран чата | ✅ [#26] |
| Индикатор связи с компьютером | Пульсирующий | Пульсирующий | ✅ [#24] |
| Переключатель с анимацией и управлением с клавиатуры | ✅ | ✅ | ✅ [#25] |
| Анимация выбора радиокнопки | ✅ | ✅ | ✅ [#27] |
| Чтение и скачивание документов проекта | ✅ | ✅ | ✅ [#87] |
| Ограничение ожидания закрытия сессии при отправке | ✅ | ✅ | ✅ [#88] |
| Индикаторы расхода | Автовыбор, общее кольцо или отдельные кнопки | Автовыбор по доступным периодам, общее кольцо или отдельные кнопки | ✅ [#90] |
| Сохранение фокуса после отправки | ✅ | ✅ | ✅ [#91] |
| Компактная шапка на телефоне | ✅ | ✅ | ✅ [#86] |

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
  <b>Vibe coding in your browser with Codex CLI and Claude Code</b><br>
  A fork of <a href="https://github.com/JustTryingAI/RemoteLLM">JustTryingAI/RemoteLLM</a> for developing and testing contributions to the original project.
</p>

<p align="center">
  <a href="server/README.md"><img src="docs/readme/node.webp" width="96" alt="Node.js 20+"></a>
  <a href="#pr-en"><img src="docs/readme/prs.webp" width="76" alt="Open PRs: 3"></a>
  <a href="LICENSE"><img src="docs/readme/license.webp" width="100" alt="MIT License"></a>
</p>

[KUIPS screen map](https://mikalaikryvusha.github.io/RemoteLLM/) · [Try settings and gestures](https://mikalaikryvusha.github.io/RemoteLLM/projects.html?settings)

[Phone, tablet and desktop mockups](https://mikalaikryvusha.github.io/RemoteLLM/adaptive-map.html) · [Try the responsive prototype](https://mikalaikryvusha.github.io/RemoteLLM/adaptive.html)

### 1. What RemoteLLM offers

**1.1.** **Vibe coding in your browser.** RemoteLLM is a cross-platform system for developing software with AI agents. Open a project from a phone, another computer or even a fridge. All you need is a compatible browser and access to the server.

**1.2.** **Your own computer hosts the site.** The agent edits project files, runs commands and tests the code on that same computer. You can connect from another device without installing development tools on it.

**1.3.** **Two AI providers.** The fork supports two flagship coding tools, **OpenAI’s Codex CLI** and **Anthropic’s Claude Code**. When both are signed in on the computer, pick the agent for each new chat right in the form. The default agent comes from the [server settings][engines]. More → Agents shows versions, sign-in and updates.

**1.4.** **Control from chat.** Describe a task, watch the response appear and stop the agent at any time. When the agent asks to run a command or edit a file, you can approve or deny the request in your browser.

**1.5.** **Quality-of-life features.** In a Codex chat, you can steer a task in progress, see how much context is left and customize sound alerts. An approval alert lets you step away from the screen while the agent works.

**1.6.** **Open source.** RemoteLLM is available under the [MIT License](LICENSE). The project’s two active contributors, the original author and the fork maintainer, both use vibe coding to develop software. The fork brings together features they rarely find in a single tool.

### 2. How to connect

**2.1.** Install Node.js 20 or later on your main computer and [start the server][server] (on Windows, run `remotellm.cmd`). The server creates `server/config.json` on first launch.

**2.2.** [Sign in to Claude Code][claude] or [set up Codex CLI][codex]. On your computer, open `http://127.0.0.1:8787` and enter the token from `server/config.json`.

**2.3.** To connect from another device, join both devices to the same Tailscale network. On your main computer, run `tailscale serve --bg 8787` if you use the default port. Open the address shown by Tailscale in the other device’s browser and enter the token.

**2.4.** To connect a phone without typing the token, open More → Devices → Connect device on the computer and point the phone’s regular camera at the QR code. A code works for one minute. Show a new one for each additional device.

Each device gets its own key and access to all projects and chats. Keys survive a server restart. Disconnect a lost device from the same list.

**2.5.** To enable sound, open More → Settings → Sound alerts. Turn on sound and choose a tone and volume for each event in Claude and Codex chats. Your browser remembers these settings. Your browser may pause playback in the background.

<a name="pr-en"></a>

### 3. Upstream and fork

**3.1.** The `develop` branch brings together changes for everyday use. The comparison below uses [upstream](https://github.com/JustTryingAI/RemoteLLM/tree/d79802d) as of December 30, 2026.

#### Branches and discussions

The [fork build][rebased] combines [upstream main][base] with two branches for Claude chats: [message modes](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-steer) and [project hooks](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-hooks). The rest of its code matches upstream main.

| Feature | Branch and code | Discussion |
|---|---|---|
| Choose whether to jump to the latest message or keep reading history when you send. Find the setting under More → Settings | [pr/chat-scroll](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-scroll) · [b3ae041](https://github.com/MikalaiKryvusha/RemoteLLM/commit/b3ae041) | Open [#130](https://github.com/JustTryingAI/RemoteLLM/pull/130) · [#124](https://github.com/JustTryingAI/RemoteLLM/issues/124) |
| The paperclip, skills and send buttons stay centered as the message field grows from one to five lines | [pr/composer-align](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/composer-align) · [a07c3e5](https://github.com/MikalaiKryvusha/RemoteLLM/commit/a07c3e5) | [#125](https://github.com/JustTryingAI/RemoteLLM/issues/125) |
| Choose Photos and videos or File from the paperclip menu. Send the original file in any format to the agent on your computer | [pr/chat-files](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-files) · [cff181c](https://github.com/MikalaiKryvusha/RemoteLLM/commit/cff181c) | [#126](https://github.com/JustTryingAI/RemoteLLM/issues/126) |
| A busy agent reads a message from another agent at its next step and answers at once | [pr/letters-now](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/letters-now) · [dc9baed](https://github.com/MikalaiKryvusha/RemoteLLM/commit/dc9baed) | Open [#128](https://github.com/JustTryingAI/RemoteLLM/pull/128) · [#122](https://github.com/JustTryingAI/RemoteLLM/issues/122) |
| Messages between agents are folded in the feed and open with a tap. Chats show only that a message was sent or received, with no “there will be no reply” lines | [pr/stopping-status](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/stopping-status) · [e6284ad](https://github.com/MikalaiKryvusha/RemoteLLM/commit/e6284ad) | ✅ [#118](https://github.com/JustTryingAI/RemoteLLM/pull/118) |
| A Codex hook or command that was running when you pressed Stop no longer spins as “Running” | [pr/hook-end](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/hook-end) · [1d5e15f](https://github.com/MikalaiKryvusha/RemoteLLM/commit/1d5e15f) | Open [#129](https://github.com/JustTryingAI/RemoteLLM/pull/129) · [#123](https://github.com/JustTryingAI/RemoteLLM/issues/123) |
| Messages get through a bad connection and run once, with the time they were written | [pr/delivery](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/delivery) · [3137f3f](https://github.com/MikalaiKryvusha/RemoteLLM/commit/3137f3f) | ✅ [#120](https://github.com/JustTryingAI/RemoteLLM/pull/120) · [#80](https://github.com/JustTryingAI/RemoteLLM/issues/80) |
| Short names for new chats, given by the agent; long names scroll in the list | [pr/chat-titles](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-titles) · [de172fe](https://github.com/MikalaiKryvusha/RemoteLLM/commit/de172fe) | ✅ [#119](https://github.com/JustTryingAI/RemoteLLM/pull/119) · [#117](https://github.com/JustTryingAI/RemoteLLM/issues/117) |
| Agents write to each other between chats: Claude → Codex, Codex → Claude, Codex → Codex | [pr/agent-messages](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/agent-messages) · [c9b26b2](https://github.com/MikalaiKryvusha/RemoteLLM/commit/c9b26b2) | ✅ [#116](https://github.com/JustTryingAI/RemoteLLM/pull/116) |
| Codex turns started by another program and their permission requests appear in the chat | [pr/codex-external-turns](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/codex-external-turns) · [8ac9e66](https://github.com/MikalaiKryvusha/RemoteLLM/commit/8ac9e66) | ✅ [#115](https://github.com/JustTryingAI/RemoteLLM/pull/115) |
| “Select all” takes one message and keeps the handles at its edges | [pr/select-all-handles](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/select-all-handles) · [ca5ecd7](https://github.com/MikalaiKryvusha/RemoteLLM/commit/ca5ecd7) | ✅ [#114](https://github.com/JustTryingAI/RemoteLLM/pull/114) |
| Choose Codex or Claude for each new chat | [pr/agent-choice](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/agent-choice) · [11e63fc](https://github.com/MikalaiKryvusha/RemoteLLM/commit/11e63fc3f384afb90b40b061447eb286beb54f33) | ✅ [#98](https://github.com/JustTryingAI/RemoteLLM/pull/98) |
| Persistent reasoning effort for Codex, with an “∞” key next to the scale | [pr/persistent-effort](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/persistent-effort) · [124c21a](https://github.com/MikalaiKryvusha/RemoteLLM/commit/124c21adcd235ab5487f7e09c68e178694c3c446) | ✅ [#99](https://github.com/JustTryingAI/RemoteLLM/pull/99) |
| Agents window: Codex and Claude Code versions, sign-in and updates | [pr/agents-window](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/agents-window) · [35f1b7f](https://github.com/MikalaiKryvusha/RemoteLLM/commit/35f1b7f04015a9843222bd14fdd9be33260c78e8) | ✅ [#100](https://github.com/JustTryingAI/RemoteLLM/pull/100) |
| Claude context usage updates while the agent is working | [pr/claude-live-context](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-live-context) · [1dfa0c5](https://github.com/MikalaiKryvusha/RemoteLLM/commit/1dfa0c5d929e4e3a458c7dc60f1946551cae7de9) | ✅ [#105](https://github.com/JustTryingAI/RemoteLLM/issues/105) |
| One chat header indicator setting for Codex and Claude, with its own Indicators section in Settings | [pr/indicator-settings](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/indicator-settings) · [b7a99b5](https://github.com/MikalaiKryvusha/RemoteLLM/commit/b7a99b55d8f1aaeff5669e6b8f2255260c6ec1b1) | ✅ [#106](https://github.com/JustTryingAI/RemoteLLM/issues/106) |
| The mouse wheel scrolls the row of projects on phone and tablet layouts | [pr/projects-wheel](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/projects-wheel) · [462b51c](https://github.com/MikalaiKryvusha/RemoteLLM/commit/462b51c216b4f541da1c512661e0c77c7705d9e0) | ✅ [#107](https://github.com/JustTryingAI/RemoteLLM/issues/107) |
| Claude chats can switch between queueing and steering messages while the agent is working | [pr/claude-steer](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-steer) · [1d78594](https://github.com/MikalaiKryvusha/RemoteLLM/commit/1d78594) | ✅ [#110](https://github.com/JustTryingAI/RemoteLLM/pull/110) |
| Claude replies sent while it is working appear in the feed | [pr/claude-narration](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-narration) · [344aece](https://github.com/MikalaiKryvusha/RemoteLLM/commit/344aece6fd99a128b517911105b43a9c1c905735) | ✅ [#108](https://github.com/JustTryingAI/RemoteLLM/issues/108) |
| Claude hooks: a list in the chat menu, runs in the feed and one switch per project | [pr/claude-hooks](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-hooks) · [0a85990](https://github.com/MikalaiKryvusha/RemoteLLM/commit/0a85990) | ✅ [#111](https://github.com/JustTryingAI/RemoteLLM/pull/111) |
| Images Claude looks at stand in the feed outside collapsed actions | [pr/claude-images](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/claude-images) · [337fee2](https://github.com/MikalaiKryvusha/RemoteLLM/commit/337fee29063a2c198c7aad6c72bd13e82a017d78) | ✅ [#103](https://github.com/JustTryingAI/RemoteLLM/issues/103) |
| On phones the scrollbar no longer covers cards and buttons in sheets | [pr/sheet-scrollbar](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/sheet-scrollbar) · [ed609de](https://github.com/MikalaiKryvusha/RemoteLLM/commit/ed609de280bad84436ce89e84bb101d41fe17f72) | ✅ [#102](https://github.com/JustTryingAI/RemoteLLM/issues/102) |
| Long project names scroll while the new chat button stays in place | [pr/project-title-scroll](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/project-title-scroll) · [8ed9814](https://github.com/MikalaiKryvusha/RemoteLLM/commit/8ed981456c113cc21a953ee02f1fc9745c8bc8d3) | ✅ [#95](https://github.com/JustTryingAI/RemoteLLM/pull/95) |
| Browse and run Codex and Claude skills from chat | [pr/chat-skills](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-skills) · [5e8cf25](https://github.com/MikalaiKryvusha/RemoteLLM/commit/5e8cf250e6d61a56abc18ff85b6ea129287f5892) | ✅ [#96](https://github.com/JustTryingAI/RemoteLLM/pull/96) |
| Reuse the model, reasoning effort and permission mode from the last new chat | [pr/chat-defaults](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-defaults) · [f4a19a9](https://github.com/MikalaiKryvusha/RemoteLLM/commit/f4a19a905cd4184630022af155ba3df9d4defb4a) | ✅ [#97](https://github.com/JustTryingAI/RemoteLLM/pull/97) |
| [Prepared images](docs/after-60/attachment-return.webp) stay with their chat when switching chats in the same tab. Sending, removing, signing out or reloading clears them. | [pr/attachment-drafts][drafts-branch] · [Code][drafts-code] | ✅ [#67] |
| Clicking outside the context card clears the focus outline. [Escape restores focus](docs/after-60/context-escape.webp) to the dial. | [pr/context-focus][focus-branch] · [Code][focus-code] | ✅ [#68] |
| The Windows hook test locates Codex CLI installed via npm. [Test results](docs/after-69/hooks-npm.webp) | [pr/hooks-npm][npm-branch] · [Code][npm-code] | ✅ [#70] |
| Expand a hook to see the event, outcome and message counts. [Context](docs/hook-runs/run-0.webp) · [Failure](docs/hook-runs/run-1.webp) · [Older entry](docs/hook-runs/run-3.webp) | [pr/hook-run-details][run-branch] · [Code][run-code] | ✅ [#62] · [#59][run-issue] |
| One-time QR sign-in with a separate key for each device. Built by the upstream author, inspired by the proposal in #58. | [#94](https://github.com/JustTryingAI/RemoteLLM/pull/94) | ✅ [#58][qr-issue] |
| The interface, prompts and documentation refer to the device running the agent as a computer. [Connection screen](docs/computer/after.webp) | [pr/computer-wording][computer-branch] · [Code][computer-code] | ✅ [#61] · [#57][computer-issue] |
| Open a chat link or choose Open file in the chat menu. Read rendered Markdown, switch to source, search the document and download the original. Access is limited to explicitly configured projects. | [pr/reader-84][project-reader-branch] · [Code][project-reader-code] | ✅ [#87] · [#46][project-reader-issue] |
| Guidance sent during a reply stays below it after reload. Codex processes it between steps. If a reply is interrupted, the text received so far stays in the conversation with an interruption label. | [pr/chat-steer][codex-steering-branch] · [Code][codex-steering-code] | ✅ [#14] · [#47][codex-steering-issue] |
| Choose which images to save after Codex views them. The default covers the current project and allowed image folders. Allowing all local images can leave copies of private pictures in chat history. | [pr/tool-images][image-scope-branch] · [Code][image-scope-code] | ✅ [#23] · [#48][image-scope-issue] |
| [Expand a long quote](docs/message-blocks/quote.gif) or [copy an entire code block](docs/message-blocks/python.gif) while it is still collapsed. Expanded blocks also have a copy button at the bottom. | [pr/message-blocks][blocks-branch] · [Code][blocks-code] | ✅ [#55] · [#49][blocks-issue] |
| For discovered projects, Codex uses the drive letter case of the configured search root. The [hook list](docs/hook-trust/list.webp) and [command details](docs/hook-trust/details.webp) show the session path. Trust changes take effect on the next turn in the same chat. | [pr/windows-hook-path][hook-trust-branch] · [Code][hook-trust-code] | ✅ [#13] · [#12][hook-trust-issue] |
| Fast speeds up generation in one Codex chat and may use more of your allowance. Availability depends on your model and plan. | [pr/chat-fast][fast-branch] · [Code][fast-code] | ✅ [#65] · [#44][fast-issue] |
| Choose reasoning effort with a full-width slider above the model list. Models without descriptions use shorter rows. The list scrolls independently in tall windows. | [pr/effort-slider][effort-branch] · [Code][effort-code] | ✅ [#54] · [#43][effort-issue] |
| Timestamps and a copy button next to each text message. Copying preserves Markdown and line breaks. | [pr/message-time-copy][copy-branch] · [Code][copy-code] | ✅ [#56] · [#42][copy-issue] |
| Go back one level from sound settings. Go back again to return to More. | [pr/settings-back][nav-branch] · [Code][nav-code] | ✅ [#64] · [#41][nav-issue] |
| Choose whether Enter sends the message or inserts a line break. By default Enter inserts a line break on touch devices and sends on computers. | [pr/message-keys][keys-branch] · [Code][keys-code] | ✅ [#71] · [#40][keys-issue] |
| Six fanfares and Hero for notifications. Each event has its own sound and volume. | [pr/fanfares][sounds-branch] · [Code][sounds-code] | ✅ [#53] · [#38][sounds-issue] |
| Scroll up slightly to pause automatic scrolling during a reply. Jump back to the latest message with one tap. | [pr/scroll-pause][scroll-branch] · [Code][scroll-code] | ✅ [#63] · [#39][scroll-issue] |
| Markdown images fit the message bubble. Select an image to open it full screen. | [pr/markdown-image-width][image-branch] · [Code][image-code] | ✅ [#52] · [#37][image-issue] |
| [Open links in your own messages](docs/small/links.webp) in a new tab. Copying preserves the original text. | [pr/user-links][links-branch] · [Code][links-code] | ✅ [#78] |
| [Automatic indicators][weekly-card] for Claude and Codex. Rings keep their size when switching chats and share the same continuous color scale. With one usage window, context and usage share a button. With two, context is on the left and usage on the right. [Settings][usage-settings] | [pr/adaptive-indicators][weekly-branch] · [Code][weekly-code] | ✅ [#90] · [#82][weekly-issue] |
| The message field keeps focus after sending. [Keep typing immediately][focus-shot]. | [pr/keep-composer-focus][focus-branch] · [Code][focus-code] | ✅ [#91] |
| [More room for chat titles][header-shot] on phones and wider margins around the controls on tablets and computers. | [pr/compact-chat-header][compact-branch] · [Code][compact-code] | ✅ [#86] |
| Background tasks can keep running after an idle Codex chat closes. If the previous process still needs time to exit, [the draft stays in the composer](docs/idle-send/draft.webp) after a two-second wait. | [pr/idle-send-84][idle-branch] · [Code][idle-code] | ✅ [#88] · [#80][idle-issue] |
| Scroll a wide table from the [first](docs/small/left.webp) to the [last column](docs/small/right.webp) inside the message. | [pr/markdown-tables][tables-branch] · [Code][tables-code] | ✅ [#79] |
| On desktop, projects, chats and the conversation appear side by side. Choosing a project opens the top chat. The side panels collapse independently. Smaller windows show two panes or a single screen. | [pr/adaptive-workspace][wide-branch] · [Code][wide-code] | ✅ [#77] · [#36][wide-issue] |
| The working and attention filters count chats matching the selected project and search query. | [pr/chat-filter-counts][counts-branch] · [Code][counts-code] | ✅ [#51] · [#34][counts-issue] |
| Project icons show work in progress, requests for action and completed work. You can turn the indicators off in Settings. [Color legend](docs/after-69/legend.webp) | [pr/project-indicators][dots-branch] · [Code][dots-code] | ✅ [#72] · [#35][dots-issue] |

[Desktop](docs/adaptive-75/desktop.webp) · [Collapsed panels](docs/adaptive-75/folded.webp) · [Tablet](docs/adaptive-75/tablet.webp) · [Phone](docs/adaptive-75/phone.webp) · [Dark theme](docs/adaptive-75/dark.webp)

#### Implemented upstream in [#74](https://github.com/JustTryingAI/RemoteLLM/pull/74)

A picker for sounds and image sources, plus the Claude context ring.

[Try a bottom sheet][select-demo] with sound search and explanations for image access settings. This interactive prototype uses sample data. [Compare three layouts in KUIPS][select-map] · [Prototype source][select-code] · [Discussion #45][select-issue]

#### Feature comparison

**3.2.** Upstream has accepted 58 PRs, including #118–120. It took six proposals (#102, #103, #105–108) straight from the fork branches. [Rebase report #127][reportd7] · [Previous report #121][report56]

✅ Available · [3 open PRs][pulls] as of December 30, 2026

| Feature | Upstream | Fork | PR |
|---|---|---|---|
| Claude Code chats, history and stop button | ✅ | ✅ | — |
| Connecting devices with a one-time QR code | ✅ | ✅ | [#94](https://github.com/JustTryingAI/RemoteLLM/pull/94) |
| Codex or Claude for each new chat | In the new chat form | In the new chat form | ✅ [#98](https://github.com/JustTryingAI/RemoteLLM/pull/98) |
| Persistent reasoning effort for Codex | ✅ | ✅ | ✅ [#99](https://github.com/JustTryingAI/RemoteLLM/pull/99) |
| Agent versions, sign-in and updates | ✅ | ✅ | ✅ [#100](https://github.com/JustTryingAI/RemoteLLM/pull/100) |
| Codex CLI chats | ✅ | ✅ | ✅ [#3] |
| Model list | Agent in the current chat | Agent in the current chat | ✅ [#1] |
| Modes and available actions | Per agent | Per agent | ✅ [#2] |
| Messages while the agent is working | Queue or steer the current task in Codex and Claude | Queue or steer the current task in Codex and Claude | ✅ [#14] · [#110](https://github.com/JustTryingAI/RemoteLLM/pull/110) |
| Messages between Claude and Codex agents in different chats | ✅ | In the [pr/agent-messages](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/agent-messages) branch | ✅ [#116](https://github.com/JustTryingAI/RemoteLLM/pull/116) |
| Messages between agents are folded to a caption in the feed | ✅ | In the [pr/stopping-status](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/stopping-status) branch | ✅ [#118](https://github.com/JustTryingAI/RemoteLLM/pull/118) |
| Short names for new chats, given by the agent | ✅ | In the [pr/chat-titles](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-titles) branch | ✅ [#119](https://github.com/JustTryingAI/RemoteLLM/pull/119) |
| A message arrives once, even if the connection was lost | ✅ | In the [pr/delivery](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/delivery) branch | ✅ [#120](https://github.com/JustTryingAI/RemoteLLM/pull/120) |
| Codex turns started by another program | ✅ | In the [pr/codex-external-turns](https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/codex-external-turns) branch | ✅ [#115](https://github.com/JustTryingAI/RemoteLLM/pull/115) |
| Codex automation modes for project access and full access | ✅ | ✅ | ✅ [#15] |
| Codex hook trust and drive letter case on Windows | ✅ | ✅ | ✅ [#13] |
| Codex hook runs in the chat feed | ✅ | ✅ | ✅ [#28] |
| Claude hook list, runs in the feed and a project switch | ✅ | ✅ | ✅ [#111](https://github.com/JustTryingAI/RemoteLLM/pull/111) |
| Remaining context in Claude and Codex | ✅ | ✅ | ✅ [#21] · [#74] |
| Image previews from Codex tools | ✅ | ✅ | ✅ [#23] |
| Images Claude looks at in the chat feed | ✅ | ✅ | ✅ [#103](https://github.com/JustTryingAI/RemoteLLM/issues/103) |
| Sound alerts for Claude and Codex | ✅ | ✅ | ✅ [#29] |
| Command confirmation and scrolling requirements | Per project | Per project | ✅ [#20] |
| Approval button updates when the command area resizes | ✅ | ✅ | ✅ [#10] |
| Permission status checks when chat updates lag | ✅ | ✅ | ✅ [#19] |
| Scrolling long chat titles | ✅ | ✅ | ✅ [#17] |
| Swipe down to dismiss bottom sheets | ✅ | ✅ | ✅ [#18] |
| “Select all” within one message in Chrome | ✅ | ✅ | ✅ [#22]. Handles at the edges of the message: ✅ [#114](https://github.com/JustTryingAI/RemoteLLM/pull/114) |
| Back gesture preview in the image viewer | Chat screen | Chat screen | ✅ [#26] |
| Computer connection indicator | Pulsing | Pulsing | ✅ [#24] |
| Animated toggle with keyboard support | ✅ | ✅ | ✅ [#25] |
| Animated radio buttons | ✅ | ✅ | ✅ [#27] |
| Read and download project documents | ✅ | ✅ | ✅ [#87] |
| Bounded wait for a closing session when sending | ✅ | ✅ | ✅ [#88] |
| Usage indicators | Automatic layout, paired ring or separate buttons | Automatic layout based on available windows, paired ring or separate buttons | ✅ [#90] |
| Keep focus after sending | ✅ | ✅ | ✅ [#91] |
| Compact chat header on phones | ✅ | ✅ | ✅ [#86] |

❤️ Thanks to [JustTryingAI][author] for creating RemoteLLM so you can use your phone to work on projects on your own computer.

[MIT License](LICENSE) · © 2026 JustTryingAI

[base]: https://github.com/JustTryingAI/RemoteLLM/tree/64ec974
[author]: https://github.com/JustTryingAI
[server]: server/README.md
[engines]: server/README.md#configjson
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

[counts-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-filter-counts
[counts-code]: https://github.com/MikalaiKryvusha/RemoteLLM/compare/80a6d3d...adf9f8733c
[counts-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/34
[dots-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/project-indicators
[dots-code]: https://github.com/JustTryingAI/RemoteLLM/pull/72/files
[dots-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/35
[wide-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/adaptive-workspace
[wide-code]: https://github.com/JustTryingAI/RemoteLLM/pull/77/files
[wide-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/36
[image-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/markdown-image-width
[image-code]: https://github.com/MikalaiKryvusha/RemoteLLM/compare/80a6d3d...64c97a2207
[image-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/37
[sounds-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/fanfares
[sounds-code]: https://github.com/MikalaiKryvusha/RemoteLLM/compare/80a6d3d...c722594be8
[sounds-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/38
[scroll-code]: https://github.com/JustTryingAI/RemoteLLM/pull/63/files
[scroll-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/39
[keys-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/message-keys
[keys-code]: https://github.com/JustTryingAI/RemoteLLM/pull/71/files
[keys-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/40
[copy-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/message-time-copy
[copy-code]: https://github.com/MikalaiKryvusha/RemoteLLM/compare/80a6d3d...0ebe0aa368
[copy-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/42
[nav-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/settings-back
[nav-code]: https://github.com/JustTryingAI/RemoteLLM/pull/64/files
[nav-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/41
[effort-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/effort-slider
[effort-code]: https://github.com/MikalaiKryvusha/RemoteLLM/compare/80a6d3d...184b333d27
[effort-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/43
[fast-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-fast
[fast-code]: https://github.com/JustTryingAI/RemoteLLM/pull/65/files
[fast-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/44
[project-reader-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/reader-84
[project-reader-code]: https://github.com/MikalaiKryvusha/RemoteLLM/commit/d835d045a6c8da763d449e892b2cc3336b28a968
[project-reader-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/46
[codex-steering-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/chat-steer
[codex-steering-code]: https://github.com/MikalaiKryvusha/RemoteLLM/commit/b02ffceb25375ebe3dbded889462f02bffd26c22
[codex-steering-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/47
[image-scope-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/tool-images
[image-scope-code]: https://github.com/MikalaiKryvusha/RemoteLLM/commit/2b9f87959835ab19ea2ae5357d61ad32a1493d70
[image-scope-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/48
[blocks-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/message-blocks
[blocks-code]: https://github.com/MikalaiKryvusha/RemoteLLM/compare/80a6d3d...ddf13a6300
[blocks-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/49
[hook-trust-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/windows-hook-path
[hook-trust-code]: https://github.com/MikalaiKryvusha/RemoteLLM/commit/218cb2308c41b93b822da86d63b5a87dcfe65370
[hook-trust-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/12
[select-demo]: https://mikalaikryvusha.github.io/RemoteLLM/select.html?v=c&e=sounds
[select-map]: https://mikalaikryvusha.github.io/RemoteLLM/select-map.html
[select-code]: https://github.com/MikalaiKryvusha/RemoteLLM/blob/a537ebb3d5ac5c4ce9ea148bb4ff2a6b7086924e/select.html
[select-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/45

[#51]: https://github.com/JustTryingAI/RemoteLLM/pull/51
[#52]: https://github.com/JustTryingAI/RemoteLLM/pull/52
[#53]: https://github.com/JustTryingAI/RemoteLLM/pull/53
[#54]: https://github.com/JustTryingAI/RemoteLLM/pull/54
[#55]: https://github.com/JustTryingAI/RemoteLLM/pull/55
[#56]: https://github.com/JustTryingAI/RemoteLLM/pull/56

[computer-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/computer-wording
[computer-code]: https://github.com/JustTryingAI/RemoteLLM/pull/61/files
[computer-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/57

[qr-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/58

[run-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/hook-run-details
[run-code]: https://github.com/JustTryingAI/RemoteLLM/pull/62/files
[run-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/59

[scroll-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/scroll-pause
[#61]: https://github.com/JustTryingAI/RemoteLLM/pull/61
[#62]: https://github.com/JustTryingAI/RemoteLLM/pull/62
[#63]: https://github.com/JustTryingAI/RemoteLLM/pull/63
[#64]: https://github.com/JustTryingAI/RemoteLLM/pull/64
[#65]: https://github.com/JustTryingAI/RemoteLLM/pull/65

[#67]: https://github.com/JustTryingAI/RemoteLLM/pull/67
[drafts-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/attachment-drafts
[drafts-code]: https://github.com/JustTryingAI/RemoteLLM/pull/67/files

[#68]: https://github.com/JustTryingAI/RemoteLLM/pull/68
[focus-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/context-focus
[focus-code]: https://github.com/JustTryingAI/RemoteLLM/pull/68/files

[rebased]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/develop
[report69]: https://github.com/JustTryingAI/RemoteLLM/issues/73
[npm-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/hooks-npm
[npm-code]: https://github.com/JustTryingAI/RemoteLLM/pull/70/files
[#70]: https://github.com/JustTryingAI/RemoteLLM/pull/70
[#71]: https://github.com/JustTryingAI/RemoteLLM/pull/71
[#72]: https://github.com/JustTryingAI/RemoteLLM/pull/72

[#74]: https://github.com/JustTryingAI/RemoteLLM/pull/74
[report56]: https://github.com/JustTryingAI/RemoteLLM/issues/121
[reportd7]: https://github.com/JustTryingAI/RemoteLLM/issues/127
[#87]: https://github.com/JustTryingAI/RemoteLLM/pull/87
[#88]: https://github.com/JustTryingAI/RemoteLLM/pull/88

[#77]: https://github.com/JustTryingAI/RemoteLLM/pull/77

[#78]: https://github.com/JustTryingAI/RemoteLLM/pull/78
[links-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/user-links
[links-code]: https://github.com/JustTryingAI/RemoteLLM/pull/78/files

[weekly-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/adaptive-indicators
[weekly-code]: https://github.com/MikalaiKryvusha/RemoteLLM/commit/19fd08c49943a732c4a643f55005aee2d944d801
[weekly-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/82
[weekly-demo]: https://mikalaikryvusha.github.io/RemoteLLM/usage/two-limits.html
[weekly-card]: https://raw.githubusercontent.com/MikalaiKryvusha/RemoteLLM/8d5947881f7478aa2fbcd54fb375d5fba21c0f11/usage/adaptive/codex-card.webp
[usage-settings]: https://raw.githubusercontent.com/MikalaiKryvusha/RemoteLLM/8d5947881f7478aa2fbcd54fb375d5fba21c0f11/usage/adaptive/claude-settings.webp
[#90]: https://github.com/JustTryingAI/RemoteLLM/pull/90
[header-shot]: https://raw.githubusercontent.com/MikalaiKryvusha/RemoteLLM/6414bdc3042380e78142f0b1baec0ebe4aafa506/usage/auto/header-after-390.webp
[compact-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/compact-chat-header
[compact-code]: https://github.com/MikalaiKryvusha/RemoteLLM/commit/820c4d0d48b54d19b2858cd8458dfee19f4e9d96
[focus-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/keep-composer-focus
[focus-code]: https://github.com/MikalaiKryvusha/RemoteLLM/commit/476e9139e2d5b940b054f1067ee765cd17f57759
[focus-shot]: https://raw.githubusercontent.com/MikalaiKryvusha/RemoteLLM/4e1d6cda68ac1100e696fddf08c830c59f9c0051/composer-focus/focus-second.webp
[#91]: https://github.com/JustTryingAI/RemoteLLM/pull/91
[#86]: https://github.com/JustTryingAI/RemoteLLM/pull/86
[idle-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/idle-send-84
[idle-code]: https://github.com/MikalaiKryvusha/RemoteLLM/commit/3e719a8c9fee6f6fa379549d248885b640885b64
[idle-issue]: https://github.com/JustTryingAI/RemoteLLM/issues/80
[#79]: https://github.com/JustTryingAI/RemoteLLM/pull/79
[tables-branch]: https://github.com/MikalaiKryvusha/RemoteLLM/tree/pr/markdown-tables
[tables-code]: https://github.com/JustTryingAI/RemoteLLM/pull/79/files
