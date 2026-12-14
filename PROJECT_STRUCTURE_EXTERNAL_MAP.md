# Карта файлов RemoteLLM

| Путь | Ответственность |
| --- | --- |
| `remotellm.cmd` | Запуск на Windows и сборка PWA при необходимости. |
| `server/src/index.ts`, `config.ts`, `projects.ts` | Сборка зависимостей, адрес сервера, список разрешённых проектов и обнаружение каталогов. |
| `server/src/http.ts`, `runtime.ts` | HTTP API, состояния чатов, согласования действий, выбор движка и остановка. |
| `server/src/engine.ts`, `engines/index.ts`, `engines/claude/` | Контракт движка, реестр и текущая реализация Claude Code. |
| `server/src/engines/codex/`, `server/scripts/codex.test.ts` | Обмен с Codex CLI, события, режимы и автономные тесты. |
| `server/src/store.ts`, `media.ts` | Метаданные чатов, лента JSONL и изображения. |
| `server/scripts/smoke.ts` | Интеграционный тест с Claude Code. |
| `app/src/api.ts`, `store.ts`, `feed.ts` | HTTP, WebSocket, восстановление истории и представление действий. |
| `app/src/ui/` | Экраны проектов и чатов, выбор модели, разрешения, подключение телефона. |
| `.kaif/`, корневые документы и каталоги навыков | Рабочая ветка форка. Исключить из PR автору. |

## Сборка

Сервер компилируется из TypeScript. Клиент проходит проверку типов и собирается Vite в `app/dist`. Каждый пакет имеет собственный lock-файл. Данные и конфигурацию сервера исключает Git.
