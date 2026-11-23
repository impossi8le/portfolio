# Аудит репозиториев — что показываем, что прячем

Проверено по живым данным GitHub (30 репозиториев `impossi8le`), истории коммитов и README, 2026-11-23.
Критерии: публичность кода, последняя реальная активность, качество README (скриншоты, демо, цифры, тесты), «вау» для одностраничника.

## Показано на сайте (9)

| Проект | Кто видит код | Последний коммит | README | Почему в списке |
|---|---|---|---|---|
| AI Card Generator | private | 2026-08-25 | — | Самая широкая AI-нагрузка: 8 сервисов, 5 провайдеров, 3-агентный контур. Кейс, не код. |
| Gantt AI Plan | public | 2026-08-28 | 5/5 | Лучший README: demo.gif, живое демо, ASCII-архитектура, 40 pytest, CI/CD с SSH-деплоем. |
| Messengers2amo | public | 2026-10-29 | 4/5 | Прод-инженерия: монорепо из 7 пакетов, CI + security-workflow, 13-слайдовый кейс. |
| VPN App Design | public | 2026-11-22 | 2/5 | 15 коммитов за 3 недели по телеметрии с устройств; нет корневого README — добавить. |
| VPN Cabinet | public | 2026-11-11 | 3/5 | Из мока в прод: 667 зелёных тестов, `utilio.cc` отвечает 303 → `/subscriptions`. |
| Ленканбан | public | 2026-10-29 | 4/5 | 11 КБ README, hero.svg, спека на 32 строки, Vitest/Playwright. |
| litellm-headroom | public | 2026-10-22 | 4/5 | 111 unittest, измеренное сжатие 6 983 → 93 токена. Сухо, но сильно. |
| CLaudeConfig | public | 2026-10-19 | 3/5 | 14 MCP-серверов, 42 скилла, свои прокси под баги draft-07. |
| MensChannels | private | 2026-10-04 | — | 3 канала, failover на 4 провайдера, измеренный ER 6,69%. Кейс. |

## Спрятано и почему

| Проект | Причина |
|---|---|
| project-docs | README 1,9 КБ, мало визуального выхлопа для одностраничника |
| claude-desktop-installer | Аккуратная проверка Authenticode, но масштаб — сноска, не карточка |
| GitDashBoard | Одна строка описания, код и README не проверены |
| hybrid-algo-trading | Сильная идея «медленный LLM + быстрый CatBoost», подтверждена одной строкой |
| vpn_app | Приватный Flutter-монорепо, README закрыт, активность с июля |
| vpnbotfree-monitor | Cron на 5 минут — слишком мелко |
| systemio-public | Тестовое Symfony-задание годичной давности |
| fintrack | README без заголовков, стоп с сентября 2025 |
| salesbot | Новый (22.11), тесты/tox/ruff/bandit есть, но корневой README — от вендоренной Scrapling |
| ai-model-50plus | Репутационный риск под вакансию — не публиковать |
| n8n-api-VPN | В README захардкожены секреты — только после ротации и чистки истории |
| BusinessCardWebsiteForVPN | В репозитории лежит `DEPLOY_KEY.txt` — убрать и ротировать ключ |
| commuspaceVPN | Корневой README чужой библиотеки |
| BuySell, bashkiriaGuide, Laravel-BashkiriaGuide, tdata-news, maxmoll_test, commuspaceVPN-test-visibility | Старые/тестовые, без презентационной ценности |

## Что реально выросло с 30.10.2026

1. **VPN App Design** — из спеки в отлаженный по телеметрии Android-клиент: 15 коммитов 31.10–22.11; починен restart-loop туннеля, 401-петля, всплыл `VpnService.protect()` с живого устройства, min-supported поднят до 157–158.
2. **VPN Cabinet** — из мока в прод: сессии в таблице `client_sessions` переживают `systemctl restart`, `Secure`-cookie за nginx, триал 7 дней, 667 тестов.
3. **Messengers2amo** — публичный снимок + publishable кейс: 13 слайдов в PowerPoint/PDF/офлайн-галерее + регрессионные тесты на медиа и reply.
4. **salesbot** — новый репозиторий (22.11): сканер скидок Ozon/WB/ЯМ, тесты, tox, ruff, bandit. Сначала — собственный README.

## Технический долг перед публикацией

- `vpn-app-design`: нет корневого README (только `docs/README.md`) — добавить.
- `salesbot`: заменить унаследованный README Scrapling.
- `lenkanban`: метрика «4 уровня тестов» — это список инструментов, а не число тестов.
- Секреты: `n8n-api-VPN` и `BusinessCardWebsiteForVPN` — ротировать ключи, вычистить историю, только потом показывать.
