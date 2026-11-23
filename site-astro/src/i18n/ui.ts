/**
 * Словарь интерфейсных строк и доступ к нему через `t`.
 *
 * Правило: у каждой строки обязаны быть обе локали. `t` бросает исключение на
 * отсутствующий ключ — молчаливый фолбэк на русский запрещён, иначе английская
 * страница однажды покажет русский текст и никто этого не заметит.
 */
import type { Lang } from './routes'

export type { Lang }

/**
 * Строки интерфейса. Ключ — точечный путь (`hero.title`), значение — текст
 * ровно для одной локали. Обе локали заполняются одновременно.
 */
export const UI = {
  ru: {
    /*
     * Общие подписи трёх ссылок на owner'а. Их читают и герой, и подвал, поэтому
     * ключ нейтрален к секции: `hero.link.*` в подвале вводил бы в заблуждение —
     * читающий решил бы, что правка строки касается только героя.
     */
    'link.github': 'GitHub',
    'link.telegram': 'Telegram',
    'link.email': 'Почта',
    'lang.name': 'RU',
    'lang.switch': 'Переключить на английский',
    'hero.eyebrow': 'AI-native разработчик',
    'hero.title': 'Строю агентные системы — и рабочие места, в которых агенты работают.',
    'hero.lede':
      'Python, FastAPI, TypeScript, MCP. Довожу LLM до продакшена: от планировщика, который правится словами, до автономной сети каналов с монетизацией.',
    'hero.cta.resume': 'Резюме PDF',
    /*
     * Агент: форма вопроса в герое и её деградация до ссылки на проекты. Ключ
     * `hero.cta.primary` («Спросить про мои проекты») убран вместе с заменой
     * одноимённой ссылки на саму форму — приглашение осталось только в
     * `agent.placeholder`, чтобы не было двух строк про одно и то же.
     */
    'agent.label': 'Вопрос к агенту',
    'agent.placeholder': 'Спросите про мои проекты — например, про очереди',
    'agent.submit': 'Спросить',
    'agent.thinking': 'Смотрю по проектам…',
    'agent.offline': 'Агент сейчас недоступен.',
    'agent.fallback': 'К списку проектов',
    'agent.sources': 'Источники',
    'pipeline.num': '01 — Как я строю',
    'pipeline.title': 'Мой конвейер разработки — не «спросил у ChatGPT».',
    'pipeline.sub':
      'Роли распределены между агентами, у каждой свой артефакт и своя граница ответственности. Ниже по цепочке — всё, что построено поверх: инструменты, память, проверки.',
    'pipeline.lead':
      'Каждый следующий артефакт строится на результате предыдущего. Версии библиотек сверяются веб-поиском, а не берутся по памяти. QA ходит по живому приложению браузером — не «тесты зелёные», а «сценарий отработал».',
    'pipeline.note.lead': 'Граница ответственности.',
    'pipeline.note':
      'Агент даёт вероятный результат. Безопасность, соответствие ТЗ и финальный состав кода проверяет человек. Это не автоматизация ради автоматизации — это способ делать больше, не теряя контроль.',
    /*
     * Секция «Кейсы»: четыре флагмана крупными карточками между конвейером и
     * сеткой. Тип проекта повторяет `kind` записи, но локализован: сырое
     * значение enum («Infra», «Docs») было бы английским на русской странице.
     */
    'cases.num': '02 — Кейсы',
    'cases.title': 'Четыре проекта, которые показывают разное.',
    'cases.kind.ai': 'AI',
    'cases.kind.backend': 'Backend',
    'cases.kind.frontend': 'Frontend',
    'cases.kind.mobile': 'Mobile',
    'cases.kind.infra': 'Инфраструктура',
    'cases.kind.docs': 'Документация',
    'projects.num': '03 — Проекты',
    'projects.title': 'Ещё четырнадцать.',
    'projects.sub': 'Не всё, что лежит в репозиториях, — только то, за что не стыдно.',
    'projects.filter.label': 'Фильтр по типу проекта',
    'projects.filter.all': 'Все',
    'projects.filter.ai': 'AI и LLM',
    'projects.filter.backend': 'Backend',
    'projects.filter.frontend': 'Frontend',
    'projects.filter.mobile': 'Mobile',
    'projects.filter.infra': 'Инфраструктура',
    'projects.filter.docs': 'Документация',
    'projects.repo': 'репозиторий',
    'projects.lock': 'код закрыт',
    'projects.lock.case': 'код закрыт · есть кейс',
    'stack.num': '04 — Стек',
    'stack.title': 'Чем работаю.',
    'contact.title': 'Ищу роль AI-native разработчика.',
    'contact.lede': 'Открыт к полной занятости и проектной работе. Пишите — отвечу быстро.',
    'contact.telegram': 'Написать в Telegram',
    'contact.resume': 'Скачать резюме',
    /*
     * Страница кейса. Надзаголовки секций вместе с их номерами — строки словаря,
     * как и везде: в разметке ни одной строки. Номер секции (01–06) относится к
     * позиции раздела, а не к номеру кейса в шапке.
     */
    /*
     * Страница 404. Файл один на обе локали (Pages отдаёт его на любой
     * неизвестный адрес), поэтому обе локали показаны рядом, каждая со своей
     * подписью и своей ссылкой назад. Отдельный ключ на локали, а не один общий
     * текст на два языка: `t` обязан отдавать строку нужной локали.
     */
    'notfound.title': 'Страницы нет.',
    'notfound.note': 'Адрес мог устареть, или в нём опечатка.',
    'notfound.back': '← В портфолио',
    'case.back': '← Все проекты',
    'case.num': 'Кейс',
    'case.meta.role': 'Роль',
    'case.meta.stack': 'Стек',
    'case.meta.repo': 'Репозиторий',
    'case.meta.status': 'Статус',
    'case.repo.open': 'Открыт на GitHub',
    'case.sec.problem.label': '01 — Проблема',
    'case.sec.problem.title': 'Контекст и проблема.',
    'case.sec.constraints.label': '02 — Ограничения',
    'case.sec.constraints.title': 'Что нельзя было сделать.',
    'case.sec.decisions.label': '03 — Решения',
    'case.sec.decisions.title': 'Развилки, которые определили продукт.',
    'case.sec.under.label': '04 — Что под капотом',
    'case.sec.under.title': 'Технологии под капотом.',
    'case.sec.hard.label': '05 — Что было трудно',
    'case.sec.hard.title': 'Реальные баги и находки.',
    'case.sec.result.label': '06 — Результат',
    'case.sec.result.title': 'Что получилось.',
    'case.next': 'Следующий кейс',
    'case.discuss': 'Обсудить проект',
  },
  en: {
    // Общие подписи ссылок — см. комментарий в русском блоке выше.
    'link.github': 'GitHub',
    'link.telegram': 'Telegram',
    'link.email': 'Email',
    'lang.name': 'EN',
    'lang.switch': 'Switch to Russian',
    'hero.eyebrow': 'AI-native developer',
    'hero.title': 'I build agentic systems — and the workspaces where agents do the work.',
    'hero.lede':
      'Python, FastAPI, TypeScript, MCP. I take LLMs to production: from a planner you edit in plain words to an autonomous network of channels with monetisation.',
    'hero.cta.resume': 'Resume PDF',
    // Агент — см. комментарий в русском блоке выше.
    'agent.label': 'Question for the agent',
    'agent.placeholder': 'Ask about my projects — for example, about queues',
    'agent.submit': 'Ask',
    'agent.thinking': 'Searching my projects…',
    'agent.offline': 'The agent is unavailable right now.',
    'agent.fallback': 'See the project list',
    'agent.sources': 'Sources',
    'pipeline.num': '01 — How I build',
    'pipeline.title': 'My development pipeline is not "I asked ChatGPT".',
    'pipeline.sub':
      'Roles are split across agents; each has its own artifact and its own limit of responsibility. Down the chain comes everything built on top of it: tools, memory, checks.',
    'pipeline.lead':
      'Each next artifact is built on the previous one’s result. Library versions are checked against a web search, not recalled from memory. QA walks the running app in a browser — not "tests are green", but "the scenario ran".',
    'pipeline.note.lead': 'Limit of responsibility.',
    'pipeline.note':
      'An agent returns a probable result. Security, spec compliance and the final composition of the code are checked by a human. This is not automation for its own sake — it is a way to do more without losing control.',
    // Секция «Кейсы» — см. комментарий в русском блоке выше.
    'cases.num': '02 — Cases',
    'cases.title': 'Four projects that each show something different.',
    'cases.kind.ai': 'AI',
    'cases.kind.backend': 'Backend',
    'cases.kind.frontend': 'Frontend',
    'cases.kind.mobile': 'Mobile',
    'cases.kind.infra': 'Infrastructure',
    'cases.kind.docs': 'Documentation',
    'projects.num': '03 — Projects',
    'projects.title': 'Fourteen more.',
    'projects.sub': 'Not everything that sits in a repository — only the work I stand behind.',
    'projects.filter.label': 'Filter by project type',
    'projects.filter.all': 'All',
    'projects.filter.ai': 'AI & LLM',
    'projects.filter.backend': 'Backend',
    'projects.filter.frontend': 'Frontend',
    'projects.filter.mobile': 'Mobile',
    'projects.filter.infra': 'Infrastructure',
    'projects.filter.docs': 'Documentation',
    'projects.repo': 'repository',
    'projects.lock': 'code closed',
    'projects.lock.case': 'code closed · case available',
    'stack.num': '04 — Stack',
    'stack.title': 'What I work with.',
    'contact.title': 'Looking for an AI-native developer role.',
    'contact.lede': 'Open to full-time and project work. Write to me — I reply quickly.',
    'contact.telegram': 'Message on Telegram',
    'contact.resume': 'Download resume',
    // Страница кейса — см. комментарий в русском блоке выше.
    // Страница 404 — см. комментарий в русском блоке выше.
    'notfound.title': 'No such page.',
    'notfound.note': 'The address may be outdated, or there is a typo in it.',
    'notfound.back': '← Back to the portfolio',
    'case.back': '← All projects',
    'case.num': 'Case',
    'case.meta.role': 'Role',
    'case.meta.stack': 'Stack',
    'case.meta.repo': 'Repository',
    'case.meta.status': 'Status',
    'case.repo.open': 'Open on GitHub',
    'case.sec.problem.label': '01 — Problem',
    'case.sec.problem.title': 'Context and the problem.',
    'case.sec.constraints.label': '02 — Constraints',
    'case.sec.constraints.title': 'What could not be done.',
    'case.sec.decisions.label': '03 — Decisions',
    'case.sec.decisions.title': 'The forks that shaped the product.',
    'case.sec.under.label': '04 — Under the hood',
    'case.sec.under.title': 'The technology under the hood.',
    'case.sec.hard.label': '05 — What was hard',
    'case.sec.hard.title': 'Real bugs and findings.',
    'case.sec.result.label': '06 — Result',
    'case.sec.result.title': 'What came out of it.',
    'case.next': 'Next case',
    'case.discuss': 'Discuss a project',
  },
} as const satisfies Record<Lang, Record<string, string>>

/**
 * Строка интерфейса для локали. Бросает исключение, если ключа нет в словаре
 * или у локали нет своего блока строк — это ошибка сборки, а не повод показать
 * текст соседней локали.
 */
export function t(lang: Lang, key: string): string {
  const dictionary: Record<string, string> | undefined = UI[lang]
  if (dictionary === undefined) {
    throw new Error(`i18n: нет словаря для локали "${lang}"`)
  }
  const value = dictionary[key]
  if (value === undefined) {
    throw new Error(`i18n: ключ "${key}" отсутствует для локали "${lang}"`)
  }
  return value
}
