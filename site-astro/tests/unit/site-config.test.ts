import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import {
  SITE_URL,
  FALLBACK_SITE_URL,
  SITE_NAME,
  SITE_LANG_DEFAULT,
  CONTACT_TELEGRAM_URL,
  CONTACT_EMAIL,
  RESUME_URL,
} from '../../src/config/site'

/**
 * Имя проекта Cloudflare Pages из `wrangler.jsonc`.
 *
 * Читается как текст, а не через JSON.parse: файл — JSONC с комментариями.
 * Нужен только `name`: он и есть единственная связь между проектом Pages и
 * бесплатным доменом `<name>.pages.dev`.
 */
function pagesProjectName(): string {
  const raw = readFileSync(new URL('../../wrangler.jsonc', import.meta.url), 'utf8')
  const match = raw.match(/"name"\s*:\s*"([^"]+)"/)
  if (match === null) throw new Error('wrangler.jsonc: не найдено поле "name"')
  return match[1]
}

/**
 * Маркеры заглушек в контактных константах.
 *
 * Блокер 3: `t.me/CHANGE_ME`, `hello@example.com` и отсутствующий
 * `public/resume.pdf` не должны уехать в прод незамеченными. Проверка ищет
 * маркер в значении и в имени: этого достаточно, чтобы поймать `CHANGE_ME`,
 * `example.com`, `replace-me`, `TODO`/`TBD`.
 */
const PLACEHOLDER_MARKERS: readonly RegExp[] = [
  /change[_-]?me/i,
  /example\.com/i,
  /replace[_-]?me/i,
  /\btodo\b/i,
  /\btbd\b/i,
]

/** Имена констант, у которых нашёлся маркер-заглушка (пусто — всё заполнено). */
function placeholderConstants(values: Record<string, string>): string[] {
  return Object.entries(values)
    .filter(([name, value]) => PLACEHOLDER_MARKERS.some((marker) => marker.test(name) || marker.test(value)))
    .map(([name]) => name)
}

/*
 * Жёсткие ворота публикации живут не здесь, а в `scripts/check-contacts.mjs`:
 * они включены в `npm run build`, то есть в единственный шаг, из которого
 * получается `dist` для любого деплоя — ручного и CI. Тест проверяет только
 * сам детектор, чтобы «зелёная» проверка не оказалась пустой.
 */
it('детектор заглушек находит маркеры', () => {
  expect(placeholderConstants({ A: 'https://t.me/CHANGE_ME', B: 'hello@example.com', C: '/resume.pdf' })).toEqual([
    'A',
    'B',
  ])
})

describe('site config', () => {
  it('SITE_URL абсолютный и без завершающего слэша', () => {
    expect(SITE_URL).toMatch(/^https:\/\//)
    expect(SITE_URL.endsWith('/')).toBe(false)
  })

  /*
   * Хост и имя проекта Pages не могут разойтись.
   *
   * Прежний тест проверял только схему и хвостовой слэш, поэтому
   * `https://impossi8le.pages.dev` проходил, хотя реальный хост проекта —
   * `impossi8le-portfolio.pages.dev`: каждый canonical, hreflang и og:url в
   * проде указывал в несуществующий домен. Теперь проект — источник имени, а
   * тест связывает его с конфигом. Если `SITE_URL` задан снаружи (свой домен),
   * он намеренно не обязан оканчиваться на `.pages.dev`, но фолбэк — обязан.
   */
  it('фолбэк SITE_URL указывает на хост проекта из wrangler.jsonc', () => {
    const project = pagesProjectName()
    expect(new URL(FALLBACK_SITE_URL).host).toBe(`${project}.pages.dev`)
  })

  it('без переопределения SITE_URL хост сайта совпадает с проектом Pages', () => {
    const envUrl = import.meta.env.SITE_URL ?? import.meta.env.PUBLIC_SITE_URL
    if (typeof envUrl === 'string' && envUrl.trim().length > 0) return
    expect(new URL(SITE_URL).host).toBe(`${pagesProjectName()}.pages.dev`)
  })
  it('локаль по умолчанию — русский', () => {
    expect(SITE_LANG_DEFAULT).toBe('ru')
  })
  it('имя сайта непустое', () => {
    expect(SITE_NAME.length).toBeGreaterThan(0)
  })
  it('контактные ссылки заполнены непустыми строками', () => {
    expect(CONTACT_TELEGRAM_URL.length).toBeGreaterThan(0)
    expect(CONTACT_EMAIL.length).toBeGreaterThan(0)
    expect(RESUME_URL.length).toBeGreaterThan(0)
  })
})
