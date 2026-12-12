# Portfolio — сайт-визитка в одном файле

**Страница, которая собирает себя сама: 18 курсоров-агентов обводят блоки, кликают и печатают текст, в финале рой частиц складывает `DANIIL ♥ HIRE ME`.**

[Живая версия](https://impossi8le-portfolio.pages.dev/) · [English](https://impossi8le-portfolio.pages.dev/en/)

[![HTML](https://img.shields.io/badge/one%20file-HTML%20%2B%20CSS%20%2B%20JS-e34f26)](#что-внутри)
[![Bytes](https://img.shields.io/badge/~240%20KB-0%20external%20requests-success)](#что-внутри)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

---

## Идея

Обычное портфолио показывает результат. Здесь показан процесс: по странице ездят курсоры с
подписями моделей, выделяют блоки, «набирают» заголовки, открывают карточки проектов — и в конце
частицы собирают призыв. Всё это — один `index.html`: разметка, стили, скрипты, шрифты и фото
вшиты внутрь, внешних запросов нет.

Две языковые версии — `site/index.html` (RU) и `site/en/index.html` (EN) — используют один движок
и один набор контента.

## Что внутри

| Файл | Зачем |
|---|---|
| `site/index.html` | русская версия: HTML + CSS + JS + шрифты + фото в одном файле, ~240 КБ |
| `site/en/index.html` | английская версия, переключатель `EN` / `RU` в меню |
| `site/assets/fonts.css` | исходные `@font-face` с base64 (Oswald + Golos Text) |
| `site/assets/portrait.webp` | портрет для диска, вшит в страницы как base64 |
| `mockups/` | ранние макеты (case-ru, index-ru) |
| `site-astro/` | прежняя версия на Astro 7 — выведена из публикации, оставлена как история |
| `docs/` | бриф контента, правила текста, аудит репозиториев, источник проектов |
| `plans/` | план работ по сайту |
| `PROJECTS.md` | карточки проектов: что показываем и почему |

## Как править

Всё настраивается объектом `CFG` в конце `index.html`:

```js
const CFG = {
  links: { github: '…', telegram: '…', email: '…' },
  agents: 18,            // сколько курсоров строят страницу
  accent: 'yellow',      // yellow | red | mint | violet
  finale: ['DANIIL', '♥', 'HIRE ME'],
  autostart: false,      // true — старт без нажатия Space
  sound: true
};
```

* **Тексты** — прямо в разметке `<main>`; каждый показываемый элемент помечен `data-b="box|text"`
  и входит в группу `data-block`.
* **Цвета и шрифты** — `:root` в `<style>` и объект `ACCENTS` в скрипте.
* **Фото** — `<img id="photo">` внутри `.disc`, картинка вшита как base64; исходник —
  `site/assets/portrait.webp`.
* **Пустая ссылка** в `CFG.links` автоматически прячет кнопку.

## Управление

| Клавиша | Действие |
|---|---|
| `Space` | старт / пауза |
| `R` | заново |
| `A` | автоскролл |
| `H` | спрятать интерфейс |
| `C` | сменить акцент |
| `1` `2` `3` | скорость |
| `M` | звук |

Параметры URL: `?auto`, `?speed=4`, `?agents=40`, `?accent=red`, `?mute`, `?play`.
Удобно для съёмки демо-видео без ручных нажатий.

## Деплой

Сайт статический, подходит любой хостинг:

**Два рабочих адреса, оба живые:**

| Хостинг | Адрес | Как обновляется |
|---|---|---|
| GitHub Pages | https://impossi8le.github.io/portfolio/ | автоматически: `.github/workflows/pages.yml` деплоит `site/` при пуше в `main` |
| Cloudflare Pages | https://impossi8ble-portfolio.pages.dev/ | вручную: `npx wrangler pages deploy site --project-name=impossi8ble-portfolio` |

Локально OAuth для wrangler уже настроен (`npx wrangler whoami` покажет аккаунт), поэтому деплой на
Cloudflare — одна команда. Workflow `.github/workflows/deploy.yml` для Cloudflare не запускается,
пока в репозитории нет секрета `CLOUDFLARE_API_TOKEN` — так и задумано, чтобы CI не краснел.

Ссылки внутри страниц относительные (`resume.pdf`, `en/`, `../`), поэтому сайт одинаково работает
и из корня домена, и из подпапки `/portfolio/`.

## Прежняя версия на Astro

`site-astro/` — полноценное приложение Astro 7 с контент-коллекциями, i18n, AI-агентом «Спроси»
(`src/agent/`), Playwright-тестами и Lighthouse-проверками. Оно сохранено как история и больше не
публикуется; актуальный сайт — один файл.

```bash
cd site-astro
npm install
npm run build      # проверка контактов → индекс агента → astro build
npm run verify     # astro check + vitest + playwright + lighthouse
```

## Документация

* [docs/README.md](docs/README.md) — как устроен сайт и как его править
* [docs/CONTENT-BRIEF.md](docs/CONTENT-BRIEF.md) — откуда взяты тексты
* [docs/COPY-RULES.md](docs/COPY-RULES.md) — правила текста и формулы заголовков
* [docs/REPO-AUDIT.md](docs/REPO-AUDIT.md) — аудит репозиториев: что показано, что скрыто
* [docs/PROJECTS-SOURCE.md](docs/PROJECTS-SOURCE.md) — источник истины по проектам

## Лицензия

MIT — см. [LICENSE](LICENSE).
