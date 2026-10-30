/**
 * Локали и локализованные пути.
 *
 * Соглашение сайта: русский — язык по умолчанию и живёт в корне без префикса,
 * английский — всегда под `/en/`. Единственные места, которые знают об этом,
 * — этот модуль и `LangSwitch.astro`; остальные страницы просто зовут
 * `localizePath`.
 */
import { SITE_URL } from '../config/site'

/** Язык интерфейса. Новая локаль добавляется здесь и в словаре `ui.ts`. */
export type Lang = 'ru' | 'en'

/** Язык по умолчанию — русский; префикс ему не нужен. */
export const DEFAULT_LANG: Lang = 'ru'

/** Все локали сайта в порядке отображения в переключателе. */
export const LANGS: readonly Lang[] = ['ru', 'en']

/** Язык, противоположный данному. */
export function otherLang(lang: Lang): Lang {
  return lang === 'ru' ? 'en' : 'ru'
}

/**
 * Локализованный путь: срезает ведущие и завершающие слэши, затем добавляет
 * префикс `/en` для английского. Пустой путь — это корень: `/` и `/en/`.
 */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.replace(/^\/+/, '').replace(/\/+$/, '')
  if (clean === '') return lang === 'ru' ? '/' : '/en/'
  return lang === 'ru' ? `/${clean}` : `/en/${clean}`
}

/**
 * Путь без префикса локали — то, что нужно переключателю языка: `/en/case/x`
 * превращается в `case/x`. Для русского пути префикса нет, он возвращается как есть.
 */
export function stripLocalePrefix(pathname: string): string {
  return pathname.replace(/^\/en(?=\/|$)/, '')
}

/**
 * Абсолютный адрес страницы для `canonical` и `hreflang`. Собирается из
 * `SITE_URL` задачи 1 — руками абсолютные адреса не пишутся.
 */
export function absoluteUrl(path: string, lang: Lang): string {
  return new URL(localizePath(path, lang), SITE_URL).href
}

/** Взаимные `hreflang`-адреса для страницы: обе локали и `x-default` (русский). */
export function alternateUrls(path: string): {
  ru: string
  en: string
  xDefault: string
} {
  return {
    ru: absoluteUrl(path, 'ru'),
    en: absoluteUrl(path, 'en'),
    xDefault: absoluteUrl(path, 'ru'),
  }
}
