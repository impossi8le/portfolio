# Источник истины по проектам и обновление сайта

Обновлено 23.11.2026 после уборки GitHub (30 репозиториев, 26 переименований).
Читать перед любой правкой блока «Что я сделал» на сайте.

## 1. Что публикуется сейчас

Публикуется **одна статическая страница**, не Astro:

| Путь | Роль |
|---|---|
| `_ravi_site/src/page.ru.html` | исходник русской страницы (268 строк) |
| `_ravi_site/src/page.en.html` | исходник английской страницы, та же структура |
| `_ravi_site/src/engine.js`, `engine.css`, `page.css` | движок курсоров-агентов и стили |
| `_ravi_site/build.mjs` | сборка: вшивает шрифты, портрет, CSS и JS в один HTML |
| `portfolio/site/index.html` | **результат сборки**, его и деплоят |
| `portfolio/site/en/index.html` | английская версия результата |
| `portfolio/.github/workflows/deploy.yml` | пуш в `main` → Cloudflare Pages |

**Править нужно только `_ravi_site/src/page.*.html`, затем пересобрать.** Правки прямо в `portfolio/site/index.html` затрутся следующей сборкой.

```powershell
node D:\hh\_ravi_site\build.mjs
```

Проверка после сборки: открыть `D:\hh\portfolio\site\index.html?auto` и `site\en\index.html?auto`, убедиться, что карточки на месте и языки не разъехались.

Деплой: коммит в `main` репозитория `portfolio` запускает workflow. Вручную:

```powershell
cd D:\hh\portfolio
npx wrangler pages deploy site --project-name=impossi8le-portfolio
```

Адрес: https://impossi8le-portfolio.pages.dev/

## 2. Где лежат факты о проектах

| Источник | Что там | Актуальность |
|---|---|---|
| `github-audit/readmes/*.md` | README всех 12 showcase-проектов в формате кейса | залиты в GitHub 23.11.2026 |
| репозитории `impossi8le/*` | первоисточник: код, docs, CI | всегда |
| `github-audit/SITE-PROJECTS.md` | карточки: одна строка пользы, стек, 3 находки | 23.11.2026 |
| `github-audit/REPORT.md` | что переименовано, что в архиве, что найдено | 23.11.2026 |
| `docs/REPO-AUDIT.md` | старый аудит 30 репозиториев | исторический, имена старые |
| `portfolio/PROJECTS.md` | старый инвентарь проектов | исторический, имена старые |
| `site-astro/src/content/projects/*.json` | структурированные карточки (18 шт., RU+EN) | архив, не публикуется |

Если факт расходится с репозиторием — верить репозиторию.

## 3. Разметка карточки на странице

Внутри `<section class="sec" id="work">` каждая карточка — отдельный `<article>`:

```html
<article class="card" data-block data-b="box">
  <div class="thumb" data-b="box"><svg viewBox="0 0 320 180" role="img" aria-label="...">
    <!-- геометрия превью: rect/path с классами s, a, d, as -->
  </svg></div>
  <div class="body">
    <span class="kind" data-b="box">AI</span>
    <h3 data-b="text">Название</h3>
    <p data-b="text">Одна-две строки: проблема и решение.</p>
    <div class="metrics" data-b="box">
      <span><b>7</b> пакетов в монорепо</span>
      <span><b>3</b> режима отправки</span>
    </div>
    <div class="tags" data-b="box">
      <span>TypeScript</span><span>Fastify</span>
      <a class="go" href="https://github.com/impossi8le/amocrm-messenger-gateway" target="_blank" rel="noopener">GitHub ↗</a>
    </div>
  </div>
</article>
```

Правила:
- `data-b="text"` — текст, который печатает агент; `data-b="box"` — блок, который обводится. Не убирать атрибуты: движок собирает страницу по ним.
- Ссылка `.go` ставится только для публичных репозиториев; для приватных — не ставить (кнопка ведёт в 404).
- Метрики — 2–3 штуки, только проверенные цифры.
- `kind` — короткий тип: `AI`, `Backend`, `App`, `Infra`.
- Обе локали правятся синхронно: `page.ru.html` и `page.en.html`.

## 4. Девять карточек, которые сейчас на сайте

| # | Заголовок | Репозиторий на GitHub сейчас | Было на сайте | Действие |
|---|---|---|---|---|
| 1 | AI Card Generator | `marketplace-card-ai` (private) | без ссылки | заменить заголовок на «Marketplace Card AI», метрику «8 сервисов в проде» → «8 сервисов в docker-compose» |
| 2 | Gantt AI Plan | `ai-gantt-planner` (public) | `biocad-gantt-ai` | обновить ссылку |
| 3 | Messengers2amo | `amocrm-messenger-gateway` (public) | `messengers2amo` | обновить ссылку, метрику «13 слайдов кейса» → «4 канала: Telegram, WhatsApp, MAX, VK» |
| 4 | VPN App Design | `vpn-client-app` (public, GPL-2.0) | `vpn-app-design` | переименовать в «VPN Client App», метрику «15 коммитов за 3 недели» → «57 релизов» |
| 5 | VPN Cabinet | `vpn-cabinet` (public) | `vpn-cabinet` | **исправить метрику**: не 667 тестов, а 620+ |
| 6 | Ленканбан | `kanban-service-desk` (public) | `lenkanban` | обновить ссылку |
| 7 | litellm-headroom | `litellm-model-router` (public) | `litellm-headroom` | переименовать в «LiteLLM Model Router», обновить ссылку |
| 8 | CLaudeConfig | `claude-desktop-mcp-config` (public) | `CLaudeConfig` | переименовать в «Claude Desktop MCP Config», обновить ссылку |
| 9 | MensChannels | `telegram-channel-network` (private) | без ссылки | переименован в «Telegram Channel Network», «4 провайдера» → 3 |

**Применено 23.11.2026:** все девять карточек в обеих локалях переименованы и перенаправлены на новые репозитории; исправлены метрики 667 → 620+, 15 коммитов → 57 релизов, «8 сервисов в проде» → «в docker-compose». В hero-блоке «Сейчас на столе» обновлены два названия, в блоке статистики исправлены «42 скилла собственной разработки» → «42 в каталоге, 3 своих» и «8 сервисов в проде» → «в одном compose». Страница пересобрана, ссылки проверены (все 200).

## 5. Каталог фактов по showcase-проектам

Проверено по репозиториям 23.11.2026. Метрики — только те, что подтверждены кодом или docs.

### 1. marketplace-card-ai (private) — карточка «Marketplace Card AI»
- RU: BI-платформа для селлеров Wildberries и Ozon: мультиагентная генерация карточек, P&L и A/B-тесты с поправкой на тренд категории.
- EN: A BI platform for Wildberries and Ozon sellers: multi-agent card generation, P&L and trend-adjusted A/B tests.
- Стек: FastAPI, React PWA, Celery, PostgreSQL, MinIO, LiteLLM.
- Метрики: 8 сервисов в docker-compose · 5 LLM-провайдеров · 3 агента в контуре.
- Ссылка: нет (private).

### 2. ai-gantt-planner (public, MIT) — «Gantt AI Plan»
- RU: Диаграмма Ганта правится на русском, а даты и зависимости пересчитывает детерминированное ядро — LLM работает только через whitelist MCP-инструментов.
- EN: A Gantt chart edited in natural language while a deterministic core recomputes dates and dependencies — the LLM acts only through whitelisted MCP tools.
- Стек: FastAPI, LiteLLM, MCP SDK, React 19, Vite, openpyxl.
- Метрики: 40 pytest-тестов · 13 MCP-инструментов · 0 ключей для демо.
- Ссылка: https://github.com/impossi8le/ai-gantt-planner

### 3. amocrm-messenger-gateway — «amoCRM Messenger Gateway»
- **Где живёт код:** актуальная разработка — приватный `impossi8le/amo-messenger-gateway` (создан 23.11.2026 после отделения от компании, история с нуля, 511 файлов). Публичный `impossi8le/amocrm-messenger-gateway` — снапшот от 29.10.2026, на него ведёт карточка сайта.
- **В проекте есть не только бэкенд:** React-консоль `apps/web` (React 18.3.1 + Vite 5.4.21 + TypeScript 5.5.4, Zustand/RTK, TanStack Table, Recharts, SCSS-модули, Vitest) и статический лендинг `apps/landing`. В карточке это отражено словами «собственная React-консоль команды».
- **Продукт называется KeepAll.** Публичная витрина: https://keepall.ru (лендинг) и https://keepall.ru/login (SPA консоли, `noindex`), демо-вход: https://keepall.ru/login?demo=1 — все три проверены 23.11.2026, отвечают 200.
- **Что можно публиковать:** только `keepall.ru`. Стенд заказчика `messengers2amo.lenremontn8n.ru` (api + postgres, вебхуки amoCRM) — внутренний, сейчас не отвечает; в карточку и документы не выносить.
- **Что умеет консоль:** инбокс обращений, карточка обращения с владельцем и сроком ответа, связка с CRM (включая amoCRM), подключения каналов, мастерские/цеха, права и доступность сотрудников, онбординг, вход и регистрация, биллинг, диагностика. Переписка может идти в штатном чате amoCRM, консоль работает и без CRM. Пользователи — операторы и руководители мастерских, публичных пользователей нет.
- RU: Self-hosted шлюз мессенджеров для amoCRM: менеджеры работают в штатных чатах CRM, сообщения не теряются, история не разъезжается.
- EN: A self-hosted messenger gateway for amoCRM: agents work inside the CRM's own chat, nothing is lost and history stays consistent.
- Стек: Node.js 24, TypeScript, Fastify 5, PostgreSQL 18, React 18, Docker Compose.
- Метрики: 7 пакетов в монорепо · 3 режима отправки off/pilot/all · 4 канала: Telegram, WhatsApp, MAX, VK.
- Ссылка: https://github.com/impossi8le/amocrm-messenger-gateway

### 4. vpn-client-app (public, GPL-2.0) — «VPN Client App»
- RU: OpenVPN-клиент для Android и iOS, где зелёный статус «защищено» невозможно выставить без измеренного доказательства.
- EN: An OpenVPN client for Android and iOS where the green "protected" state cannot exist without measured evidence.
- Стек: Kotlin 2.1, Jetpack Compose, OpenVPN 3 через JNI, Swift/SwiftPM, GitHub Actions.
- Метрики: 57 релизов · 94 файла тестов · min-supported 157.
- Ссылка: https://github.com/impossi8le/vpn-client-app
- Осторожно: iOS — только Swift-пакеты, app-таргета нет; проба защиты пока заглушка. Не писать «работает на iOS».

### 5. vpn-cabinet (public, MIT) — «VPN Cabinet»
- RU: Личный кабинет VPN: вход по почте или Telegram, покупка подписки, регионы и конфиги.
- EN: A VPN customer portal: email or Telegram sign-in, subscription purchase, regions and configs.
- Стек: Python, FastAPI, Jinja2, ЮKassa, systemd.
- Метрики: 620+ тестов · рабочее демо utilio.cc · кабинет не ходит в базу напрямую.
- Ссылка: https://github.com/impossi8le/vpn-cabinet · демо https://utilio.cc

### 6. kanban-service-desk (public, MIT) — «Ленканбан»
- RU: Внутренний сервис-деск: канбан-доски, обращения с перепиской и файлами, роли, уведомления и личный дневник.
- EN: An internal service desk: kanban boards, request cards with chat and files, roles, notifications and a personal day planner.
- Стек: Next.js 15, React 19, TypeScript, Prisma 6, PostgreSQL, Socket.IO 4.
- Метрики: 2 цели сборки · отдельный Socket.IO-сервер · 4 уровня проверок (Vitest, Testing Library, Playwright, ESLint).
- Ссылка: https://github.com/impossi8le/kanban-service-desk
- Осторожно: CI красный на трёх последних прогонах — не писать «всё зелёное».

### 7. litellm-model-router (public, MIT) — «LiteLLM Model Router»
- RU: Локальный шлюз моделей: алиасы, fallback-цепочки, сжатие промпта и редактор конфигурации.
- EN: A local model gateway: aliases, fallback chains, prompt compression and a config editor.
- Стек: Python 3.12, LiteLLM Proxy, Headroom, PowerShell-лаунчеры, YAML.
- Метрики: 111 unittest · 6 983 → 93 токена при сжатии · откат конфига из бэкапа.
- Ссылка: https://github.com/impossi8le/litellm-model-router

### 8. claude-desktop-mcp-config (public, MIT) — «Claude Desktop MCP Config»
- RU: Готовая сборка Claude Desktop: 14 MCP-серверов, два прокси-фикса под несовместимые схемы и свой orchestrator-MCP на шесть ролей.
- EN: A ready-made Claude Desktop setup: 14 MCP servers, two proxy fixes for incompatible schemas and a custom six-role orchestrator MCP.
- Стек: Node.js, PowerShell, LiteLLM, MCP.
- Метрики: 14 MCP-серверов · 42 скилла (16 официальных Anthropic) · 9 инструментов orchestrator.
- Ссылка: https://github.com/impossi8le/claude-desktop-mcp-config

### 9. telegram-channel-network (private) — «Telegram Channel Network»
- RU: Сеть Telegram-каналов, которая сама собирает материал, пишет посты и продаёт приват.
- EN: A network of Telegram channels that gathers material, writes posts and sells private access on its own.
- Стек: Python, Telethon, MySQL, ЮKassa, systemd.
- Метрики: 3 канала в сети · каскад провайдеров в failover · quality gate 8/10.
- Ссылка: нет (private), живой канал https://t.me/out_system
- Не переносить ER 6,69 % без пересчёта — цифра из research-документа 2026 года.

### 10. marketplace-deals-bot (private, MIT) — кандидат в карточки
- RU: Бот скидок: сканирует Ozon, Wildberries и Яндекс.Маркет, проверяет цену по рынку и публикует только подтверждённое человеком.
- EN: A deals bot: scans Ozon, Wildberries and Yandex Market, verifies market price and publishes only what a human approved.
- Стек: Python, aiogram, Scrapling, SQLite.
- Метрики: 3 площадки · 2 параллельные сверки · 0 публикаций без подтверждения.
- Ссылка: нет (private).

### 11. imp-vpn-flutter (private, MIT) — кандидат в карточки
- RU: Кроссплатформенный VPN-клиент на Flutter с общим контрактом для Android, iOS и Windows.
- EN: A cross-platform Flutter VPN client sharing one contract across Android, iOS and Windows.
- Стек: Flutter, Dart, `core/contracts`, GitHub Actions.
- Метрики: 3 платформы · 4 джобы CI · 4 тест-файла.
- Ссылка: нет (private).
- Осторожно: реального туннеля нет, профили живут в памяти — не писать «подключается к VPN».

### 12. fintrack (public, MIT) — кандидат в карточки
- RU: Трекер финансов на Laravel и Vue: баланс меняется только в транзакции, повтор операции не создаёт дубль.
- EN: A Laravel and Vue finance tracker where the balance only changes inside a transaction and retries never duplicate a movement.
- Стек: PHP 8.2, Laravel, Vue 3, MySQL, Redis, Docker Compose.
- Метрики: 5 сервисов compose · идемпотентность по external_id · bcadd вместо float.
- Ссылка: https://github.com/impossi8le/fintrack
- Осторожно: тестов фактически нет, CI нет.

### 13. docs-as-code-site (private с 23.11.2026)
- Не публиковать как публичный кейс: репозиторий закрыт, GitHub Pages отключён.
- Если понадобится раздел про документацию — описывать как практику, без ссылки.

### Не добавлять на сайт

`ai-issue-task-dashboard`, `hybrid-trading-design-doc`, `claude-desktop-installer`, `pwa-vpn-spec`, `symfony-price-api`, `maxmoll-laravel-test`, `tdata-news-test-task`, `qnits-take-home-rn`, `buysell-marketplace-app` — в архиве с 23.11.2026.
`symfony-price-api` можно вернуть, если понадобится PHP-кейс: жив, но это тестовое задание.

## 6. Порядок обновления карточки

1. Взять факты из `github-audit/readmes/<repo>.md` — разделы «Что умеет» и «Инженерные находки».
2. Поправить карточку в `_ravi_site/src/page.ru.html`: заголовок, описание, метрики, теги, ссылку.
3. Повторить то же в `page.en.html` — тексты не копировать из RU, переводить.
4. `node D:\hh\_ravi_site\build.mjs`
5. Открыть `portfolio/site/index.html?auto` и `portfolio/site/en/index.html?auto`: карточка на месте, агенты её обводят, метрики не врут.
6. `cd D:\hh\portfolio; git add -A; git commit -m "content: ..."; git push`
7. Workflow `deploy.yml` выложит страницу. Проверить https://impossi8le-portfolio.pages.dev/ и `/en/`.

## 7. Astro-каталог (архив, но полезен)

`portfolio/site-astro/` не публикуется, но там лежит аккуратная модель данных — пригодится, если снова захочется генерировать карточки из JSON.

Коллекции: `src/content/projects/*.json` и `src/content/cases/*.json`.
Схемы: `src/content/config.ts` (Zod).

Обязательные поля проекта: `slug`, `tier` (`flagship` | `grid`), `kind` (`AI` | `Backend` | `Frontend` | `Mobile` | `Infra` | `Docs`), `visibility`, `order`, и **обе локали** `ru`/`en` с `name`, `problem`, `stack[]`, `metrics[{value,label}]`.
Публичный проект обязан иметь `repoUrl`; флагман — `caseSlug`.

Сейчас в каталоге 18 старых slug'ов, 7 кейсов, ссылки на прежние имена — если возвращаться к Astro, синхронизировать с таблицей из раздела 4.

## 8. Правила, которые нельзя нарушать

1. **Только проверенные цифры.** Если число не подтверждено кодом или docs — либо пересчитать, либо убрать.
2. **Не выдавать приватное за публичное.** Для private-репозиториев кнопки GitHub нет.
3. **Не приписывать готовое.** У `imp-vpn-flutter` нет туннеля, у `fintrack` нет тестов, у `vpn-client-app` нет iOS-приложения — это либо опускается, либо пишется честно.
4. **Обе локали.** Русский текст на `/en/` — ошибка.
5. **Ссылки проверять.** Старые имена редиректят, но в тексте должны быть новые.

## 9. Секция «Чем работаю» (стек на главной)

Файл: `_ravi_site/src/page.ru.html` / `page.en.html`, `<section class="sec" id="stack">`.
Порядок строк = приоритет: **AI и LLM → Backend → Frontend → Данные → Mobile → Инфраструктура**. Под заголовком стоит подпись «Сверху вниз — от ежедневного к эпизодическому».

Сейчас в стеке:
- **AI и LLM:** Claude Code, Codex, DeepSeek, MCP, LiteLLM, RouterAI, OpenRouter, Gemini, Groq, вайб-кодинг.
- **Backend:** Python, FastAPI, PHP, Laravel, Symfony, Node.js, TypeScript.
- **Frontend:** React, Next.js, Vue 3, Vite, Tailwind, SCSS, HTML / CSS.
- **Данные:** PostgreSQL, MySQL, SQLite, Redis, SQLAlchemy, MinIO / S3.
- **Mobile:** Flutter, React Native (Expo), Kotlin, Swift, OpenVPN 3, TunnelKit.
- **Инфраструктура:** Docker Compose, Nginx, GitHub Actions, systemd, Cloudflare, VPS.

Убрано 23.11.2026 как то, чем владелец **не пользовался лично**: Grafana, Alembic, Prisma, Astro, Radix, TanStack Query, Fastify.

**Правило:** в личном стеке — только то, что человек реально трогал. Технология проекта может остаться в теге карточки (например, `Fastify` у amoCRM — это стек продукта), но не в разделе «Чем работаю».

## 10. Долги

- `marketplace-card-ai` и `telegram-channel-network` без лицензии — осознанно, коммерческие активы.
- `fintrack`: нет тестов и CI; `.env.example` добавлен 23.11.2026.
- `kanban-service-desk`: CI красный (unit + webkit E2E).
- `ai-gantt-planner`: демо на `95.142.46.44:8080` мертво, из README убрано.
- Метрика «667 тестов» на странице исправлена на 620+ (23.11.2026).
- Старый публичный снапшот `amocrm-messenger-gateway` не архивирован: на него ведёт карточка. Решить — оставить как витрину или архивировать и снять ссылку.
- Исходники сайта (`_ravi_site/`) лежат **вне репозитория** `portfolio`; в git попадает только собранный `site/`. Если это мешает, перенести `_ravi_site/src` в `portfolio/site-src/` и поправить пути в `build.mjs`.
