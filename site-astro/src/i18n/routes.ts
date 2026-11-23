/**
 * Локали и локализованные пути.
 *
 * Соглашение сайта: русский — язык по умолчанию и живёт в корне без префикса,
 * английский — всегда под `/en/`. Единственные места, которые знают об этом,
 * — этот модуль и `LangSwitch.astro`; остальные страницы просто зовут
 * `localizePath`.
 */
import { SITE_URL, SITE_LANG_DEFAULT } from '../config/site'

/**
 * Язык интерфейса. Локаль по умолчанию здесь НЕ повторяется литералом — она
 * берётся из `site.ts`, единственного источника истины. Английский добавлен как
 * вторая локаль; новая локаль появляется здесь и в словаре `ui.ts`.
 */
export type Lang = typeof SITE_LANG_DEFAULT | 'en'

/** Язык, противоположный данному. */
export function otherLang(lang: Lang): Lang {
  return lang === SITE_LANG_DEFAULT ? 'en' : SITE_LANG_DEFAULT
}

/**
 * Локализованный путь: срезает ведущие и завершающие слэши, затем приписывает
 * префикс локали. У локали по умолчанию префикса нет — это и есть причина, по
 * которой сравнение идёт с константой из `site.ts`, а не с литералом. Пустой
 * путь — это корень: `/` для локали по умолчанию и `/en/` для английского.
 */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.replace(/^\/+/, '').replace(/\/+$/, '')
  const prefix = lang === SITE_LANG_DEFAULT ? '' : `/${lang}`
  return `${prefix}/${clean}`
}

/**
 * Путь без префикса локали — то, что нужно переключателю языка: `/en/case/x`
 * превращается в `case/x`. Префикс выводится из языка, а не пишется литералом,
 * поэтому при смене языка по умолчанию правка нужна ровно в одном файле.
 */
export function stripLocalePrefix(pathname: string): string {
  const prefix = `/${otherLang(SITE_LANG_DEFAULT)}`
  if (pathname === prefix) return '/'
  return pathname.startsWith(`${prefix}/`) ? pathname.slice(prefix.length) : pathname
}

/**
 * Абсолютный адрес страницы для `canonical` и `hreflang`. Собирается из
 * `SITE_URL` задачи 1 — руками абсолютные адреса не пишутся.
 */
export function absoluteUrl(path: string, lang: Lang): string {
  return new URL(localizePath(path, lang), SITE_URL).href
}

/** Взаимные `hreflang`-адреса страницы: адрес в каждой локали и `x-default`. */
export interface Alternates {
  /** Адрес страницы в каждой локали сайта. */
  byLang: Record<Lang, string>
  /** Адрес для `hreflang="x-default"` — совпадает с локалью по умолчанию. */
  xDefault: string
}

/**
 * Собирает `hreflang`-адреса для пути. Обе локали выводятся из констант, поэтому
 * разъехаться с `site.ts` не могут; `x-default` указывает на локаль по умолчанию.
 */
export function alternateUrls(path: string): Alternates {
  const byLang = {} as Record<Lang, string>
  for (const lang of [SITE_LANG_DEFAULT, otherLang(SITE_LANG_DEFAULT)] as Lang[]) {
    byLang[lang] = absoluteUrl(path, lang)
  }
  return { byLang, xDefault: absoluteUrl(path, SITE_LANG_DEFAULT) }
}
