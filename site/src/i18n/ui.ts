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
 * Строки интерфейса. Ключ — точечный путь (`home.title`), значение — текст
 * ровно для одной локали. Обе локали заполняются одновременно.
 */
export const UI = {
  ru: {
    'lang.name': 'RU',
    'lang.switch': 'Переключить на английский',
    'home.title': 'Каркас готов — страницы собираются, токены на месте.',
    'home.lede':
      'Заглушка первого этапа. Реальные разделы появятся в следующих задачах плана; эта страница существует, чтобы сборка и деплой были проверены.',
  },
  en: {
    'lang.name': 'EN',
    'lang.switch': 'Switch to Russian',
    'home.title': 'The skeleton is in place — pages build, design tokens are live.',
    'home.lede':
      'A first-stage placeholder. Real sections arrive in the following plan tasks; this page exists so that the build and the deploy are verified.',
  },
} as const satisfies Record<Lang, Record<string, string>>

/** Все ключи словаря — сумма ключей локалей; сейчас наборы совпадают. */
export type UIKey = keyof (typeof UI)['ru']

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
