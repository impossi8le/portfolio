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
    'lang.name': 'RU',
    'lang.switch': 'Переключить на английский',
    'hero.eyebrow': 'AI-native разработчик',
    'hero.title': 'Строю агентные системы — и рабочие места, в которых агенты работают.',
    'hero.lede':
      'Python, FastAPI, TypeScript, MCP. Довожу LLM до продакшена: от планировщика, который правится словами, до автономной сети каналов с монетизацией.',
    'hero.cta.primary': 'Спросить про мои проекты',
    'hero.cta.resume': 'Резюме PDF',
    'hero.link.github': 'GitHub · 29 репозиториев',
    'hero.link.telegram': 'Telegram',
    'hero.link.email': 'Почта',
  },
  en: {
    'lang.name': 'EN',
    'lang.switch': 'Switch to Russian',
    'hero.eyebrow': 'AI-native developer',
    'hero.title': 'I build agentic systems — and the workspaces where agents do the work.',
    'hero.lede':
      'Python, FastAPI, TypeScript, MCP. I take LLMs to production: from a planner you edit in plain words to an autonomous network of channels with monetisation.',
    'hero.cta.primary': 'Ask about my projects',
    'hero.cta.resume': 'Resume PDF',
    'hero.link.github': 'GitHub · 29 repositories',
    'hero.link.telegram': 'Telegram',
    'hero.link.email': 'Email',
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
