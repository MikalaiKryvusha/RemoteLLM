# KAIF в RemoteLLM

В рабочей ветке форка KAIF хранит план, результаты проверок и правила передачи изменений автору. Перед работой прочитай [статус](STATUS.md) и [правила форка](HOUSE_RULES.md). Ветки для PR создаём от исходного проекта. В них не должно быть файлов KAIF.

## Устройство KAIF в этом проекте

| Часть | Роль в этом проекте |
|-------|---------------------|
| `AGENT_GUIDE.md` | Канон, который агент читает перед каждой задачей. |
| `PHILOSOPHY.md` | Как агент мыслит (KISS + Оккам + расширенный набор принципов). |
| `REQUIREMENTS_FRAMEWORK.md` / `TESTING_FRAMEWORK.md` / `BUG_FIXING_FRAMEWORK.md` | Требования формируют требуемое, тестирование сверяет сделанное с ним, починка багов закрывает разрыв. |
| `GOAL.md` / `MASTER_PLAN.md` | Видение и поэтапный путь к нему. |
| `STATUS.md` | Живое состояние — обновляется после каждой значимой задачи. |
| `PROJECT_STRUCTURE_EXTERNAL_MAP.md` / `PROJECT_ARCHITECTURE_INTERNAL_MAP.md` | Внешняя и внутренняя карты. |
| `plans/ ideas/ bugs/ researches/ interviews/ homeworks/ reports/` | Директории знаний (в каждой свой README). |
| `.kaif/skills-canonical/` (или эквивалент вашей агентской системы) | Повторяемые ритуалы (`/resume`, `/pause`, циклы, …). |
| `.kaif/kaif.json` | Маркер развёртывания: версия, сфера, агент, трекинг. |

## Запись о развёртывании

| Поле | Значение |
|------|----------|
| Версия | 2.11 · Oriented KAIF |
| Дата | 2026-12-14 |
| Установка | Штатный загрузчик, SHA-256 сверены с активами релиза v2.11 |
| Сфера | programming |
| Системы | Claude Code, Codex, Kimi Code, Grok Build, Cline, Zoo Code |
| Язык | Русский |
| Режим | standard |
| Источник обновлений | origin · [MikalaiKryvusha/KAIF](https://github.com/MikalaiKryvusha/KAIF) |

## Жизнь с KAIF (жизненный цикл)

`/kaif-version` (проверить обновления) · `/kaif-update` (уважительная миграция из origin) · `/kaif-fork`
(развивать свой) · `/kaif-switch-origin` · `/kaif-remove` (частичное сохраняет ваши артефакты, либо
полное — всегда уважительно). Опора — npm-хендлы `kaif:*`.

<!-- KAIF:AUTHOR-NOTE:BEGIN — this whole region is stripped mechanically on anonymous installs -->
---

## Заметка от автора

> KAIF был придуман и разработан как вынужденная необходимость (Николай Кривуша) Криником при совместной
> работе в режиме вайбкодинга с Claude над программным продуктом в конце жаркого июня 2026 года, в
> г. Минск. Дата рождения KAIF — 30 июня 2026 г.

*(English:)*

> KAIF was conceived and built out of necessity by **Krinik (Mikalai Kryvusha / Николай Кривуша)** during
> vibe-coding sessions with Claude on a software product, at the end of a hot June 2026, in Minsk.
> **KAIF's birthday is 30 June 2026.**
<!-- KAIF:AUTHOR-NOTE:END -->
