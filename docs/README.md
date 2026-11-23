# Сайт-визитка — один файл

Пересборка личного сайта в стиле `ravi-paribrajak.vercel.app`: страница собирает себя сама, 18 курсоров-агентов обводят блоки, кликают и печатают текст, в финале рой частиц складывает `DANIIL ♥ HIRE ME`.

## Что внутри

| Файл | Зачем |
|---|---|
| `site/index.html` | русская версия: HTML + CSS + JS + шрифты + фото в одном файле, ~240 КБ, 0 внешних запросов |
| `site/en/index.html` | английская версия, тот же движок и контент; переключатель `EN` / `RU` в меню |
| `site/assets/fonts.css` | исходные `@font-face` с base64 (Oswald + Golos Text, latin + cyrillic) — уже вшиты в обе страницы |
| `assets/portrait.webp` | портрет 512×512 для диска (вшит в страницы как base64) |
| `CONTENT-BRIEF.md` | откуда взяты тексты и что осталось TODO |
| `COPY-RULES.md` | 10 правил текста, 4 формулы H1, 5 готовых промтов, чек-лист, 19 источников |
| `REPO-AUDIT.md` | аудит 30 репозиториев: что показано, что спрятано и почему |
| `PROJECTS-SOURCE.md` | источник истины по проектам: новые имена репозиториев, проверенные цифры, порядок обновления карточек |

Деплой-корень — только `site/index.html` и `site/assets/`; вся документация лежит рядом, в `docs/`, и на сайт не попадает.

## Как править

1. **Ссылки и настройки** — объект `CFG` в `<script>` в конце `index.html`:
   ```js
   links: { github: '…', telegram: '…', email: 'motin.danil@gmail.com' }
   agents: 18            // сколько курсоров
   accent: 'yellow'      // yellow | red | mint | violet
   finale: ['DANIIL','♥','HIRE ME']
   autostart: false      // true — старт без нажатия Space
   ```
   Пустая ссылка автоматически прячет кнопку. Сейчас заполнены GitHub, Telegram и email.
2. **Тексты** — прямо в разметке `<main>`; каждый показываемый элемент помечен `data-b="box|text"` и входит в `data-block` (группа сборки).
3. **Цвета и шрифты** — `:root` в `<style>` и объект `ACCENTS` в скрипте.
4. **Фото** — `<img id="photo">` внутри `.disc`, картинка вшита как `data:image/webp;base64`. Заменить можно пересборкой: исходник `site/assets/portrait.webp`.
5. **Тексты обеих языков** живут в `_ravi_site/src/page.ru.html` и `page.en.html`; сборка — `node D:\hh\_ravi_site\build.mjs`, она пишет обе страницы в `site/`.

## Проверка и съёмка

Параметры URL: `?auto` (старт без Space), `?speed=4`, `?agents=40`, `?accent=red`, `?mute`, `?play`.

Клавиши: `Space` — старт/пауза, `R` — заново, `A` — автоскролл, `H` — спрятать интерфейс, `C` — цвет, `1/2/3` — скорость, `M` — звук.

## Деплой

Файл статический — подходит любой хостинг:

- **Vercel:** `npx vercel --prod` из папки (Framework: Other, build command пустой).
- **Cloudflare Pages:** drag-and-drop папки или подключить репозиторий, output = `/`.
- **GitHub Pages:** положить `index.html` в корень ветки `gh-pages`.

## Осталось до публикации

- [ ] подтвердить Telegram-ссылку (в `CFG.links.telegram` сейчас `https://t.me/impossi8le`);
- [x] email `motin.danil@gmail.com` — кнопка «Почта» на обеих версиях;
- [x] фото 512×512 вместо монограммы;
- [x] RU и EN опубликованы: https://impossi8le-portfolio.pages.dev/ и `/en/`;
- [x] старый Astro-сайт сохранён в `../site-astro` и больше не публикуется; workflow `deploy.yml` выкладывает эту страницу.
