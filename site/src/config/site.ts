/**
 * Единственный источник абсолютных адресов и имени сайта.
 *
 * Все абсолютные URL (canonical, hreflang, og:url, sitemap) обязаны браться
 * отсюда — при переезде на свой домен правится одна переменная окружения.
 */

/**
 * Фолбэк для сборки без переменных окружения — бесплатный домен Cloudflare
 * Pages. Переопределяется переменной окружения `SITE_URL` (см. deploy.yml).
 */
export const FALLBACK_SITE_URL = 'https://impossi8le-portfolio.pages.dev'

/** Значение из окружения, обрезанное по краям; пустая строка считается отсутствием. */
function readUrl(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : undefined
}

/** Абсолютный адрес сайта без завершающего слэша. */
export const SITE_URL: string = (
  readUrl(import.meta.env.SITE_URL) ??
  readUrl(import.meta.env.PUBLIC_SITE_URL) ??
  FALLBACK_SITE_URL
).replace(/\/+$/, '')

/** Имя сайта для `<title>` и `og:site_name`. */
export const SITE_NAME: string = 'Daniil · impossi8le'

/** Локаль по умолчанию: корень сайта — русская версия, английская живёт в `/en/`. */
export const SITE_LANG_DEFAULT = 'ru'

/** Профиль GitHub владельца — для героя и блока контактов. */
export const SITE_GITHUB_URL: string = 'https://github.com/impossi8le'

/*
 * ЗАГЛУШКИ — заменить до публикации: реальных значений владелец ещё не дал,
 * никого из них нельзя выпускать наружу в текущем виде.
 */
/** Ссылка на Telegram для блока контактов и футера. */
export const CONTACT_TELEGRAM_URL: string = 'https://t.me/CHANGE_ME'

/** Адрес почты для блока контактов и футера. */
export const CONTACT_EMAIL: string = 'hello@example.com'

/** Файл резюме; до появления `public/resume.pdf` ссылка ведёт в никуда. */
export const RESUME_URL: string = '/resume.pdf'
