/**
 * Обработчик `POST /api/ask`.
 *
 * Ключевое решение: обработчик принимает биндинги (`AI`, `RATE_LIMIT`) и тело
 * запроса параметрами, а не читает глобалы. Поэтому вся его логика — лимит,
 * отказ на подмену инструкций, вызов модели, отбор источников — упражняется
 * юнит-тестом с фейковыми биндингами, без Cloudflare и без сети. Обёртка
 * Pages Function (`functions/api/ask.ts`) держит только адаптер и делегирует
 * сюда.
 *
 * Порядок проверок в `handleAsk` неслучаен:
 *  1. тело запроса — мусор дешевле отсечь сразу (400);
 *  2. рейт-лимит — до всего, что стоит денег; его сбой даёт 503 (fail closed);
 *  3. подмена инструкций — отказ без обращения к модели;
 *  4. модель — единственная ветка, которая тратит бюджет.
 */
import index from '../generated/agent-index.json'
import type { Lang } from '../i18n/routes'
import {
  MODEL,
  buildSystemPrompt,
  isAllowedQuestion,
  refusalAnswer,
} from './prompt'
import type { RateLimiter } from './rate-limit'

// Публичный интерфейс модуля — то, что импортирует тест и обёртка.
export { buildSystemPrompt, isAllowedQuestion } from './prompt'
export { MODEL } from './prompt'
export type { RateLimiter } from './rate-limit'

/** Сообщение диалога для Workers AI. */
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

/** Минимум от биндинга `AI`, который нужен обработчику. */
export interface AiBinding {
  run(model: string, input: { messages: ChatMessage[]; max_tokens?: number }): Promise<{ response?: string }>
}

/** Биндинги, которые обработчик получает снаружи. */
export interface AgentBindings {
  AI: AiBinding
  RATE_LIMIT: RateLimiter
}

/** Тело запроса после разбора. */
export interface AskInput {
  question: string
  lang: Lang
}

/** Форма записи индекса (подмножество нужных полей). */
interface IndexEntry {
  slug: string
  name: string
  kind: string
  visibility: string
  problem: string
  stack: string[]
  hardParts: string[]
}

const ENTRIES = index as IndexEntry[]

/** Сколько источников максимум возвращаем. Больше — это уже «весь индекс». */
const MAX_SOURCES = 3

/** Слова вопроса, слишком общие для отбора источников. */
const STOP_WORDS = new Set([
  'есть', 'опыт', 'опыта', 'какие', 'какой', 'какая', 'что', 'чем', 'про', 'для',
  'твоих', 'моих', 'меня', 'тебя', 'скажи', 'расскажи', 'можно',
  'have', 'your', 'with', 'what', 'that', 'this', 'does', 'experience',
])

/** Ответ-заглушка на нераспознанное тело запроса — всегда одна и та же строка. */
function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  })
}

/** Разбирает тело запроса. Всё, что не `{ question: string, lang: 'ru'|'en' }`, — null. */
function parseInput(raw: unknown): AskInput | null {
  if (typeof raw !== 'object' || raw === null) return null
  const record = raw as Record<string, unknown>
  const question = typeof record.question === 'string' ? record.question.trim() : ''
  if (question.length === 0) return null
  const lang: Lang = record.lang === 'en' ? 'en' : 'ru'
  return { question, lang }
}

/** Значимые слова строки: длиной от четырёх букв, без стоп-слов, в нижнем регистре. */
function keywords(text: string): string[] {
  const words = text.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}+.#-]*/gu) ?? []
  return words.filter((w) => w.length >= 4 && !STOP_WORDS.has(w))
}

/** Обрезает слово до общего корня, чтобы «очередями» находило «очереди». */
function stem(word: string): string {
  return word.slice(0, 5)
}

/**
 * Отбирает источники: проекты, на которые ответ действительно опирался.
 *
 * Два сигнала, в порядке доверия:
 *  1. проект назван в тексте ответа (slug или имя) — самый сильный;
 *  2. проект перекликается с ключевыми словами вопроса по стеку, описанию или
 *     трудным местам.
 * Обрезка до `MAX_SOURCES` не даёт вернуть весь индекс. Пустой массив — тоже
 * честный результат: значит, ответ ни на один проект не опирался.
 */
export function selectSources(question: string, answer: string, entries: IndexEntry[] = ENTRIES): string[] {
  const answerLower = answer.toLowerCase()

  const named = entries.filter(
    (e) => answerLower.includes(e.slug.toLowerCase()) || answerLower.includes(e.name.toLowerCase()),
  )

  const stems = [...new Set(keywords(question).map(stem))]
  const matched =
    stems.length === 0
      ? []
      : entries.filter((e) => {
          const haystack = [e.name, e.kind, e.problem, e.stack.join(' '), e.hardParts.join(' ')]
            .join(' ')
            .toLowerCase()
          return stems.some((s) => haystack.includes(s))
        })

  const slugs = [...named, ...matched].map((e) => e.slug)
  return [...new Set(slugs)].slice(0, MAX_SOURCES)
}

/**
 * Обрабатывает вопрос к агенту. Возвращает `Response`: `{ answer, sources }` на
 * успехе (200) либо `{ error }` с 400, 429 или 503.
 */
export async function handleAsk(input: unknown, bindings: AgentBindings): Promise<Response> {
  const parsed = parseInput(input)
  if (parsed === null) {
    return json(400, { error: 'Ожидается тело { question: string, lang: "ru" | "en" }' })
  }
  const { question, lang } = parsed

  // 2. Рейт-лимит — первым, до всего, что стоит денег. Любая ошибка хранилища
  // (в том числе отказ `check()`) закрывает агент, а не пропускает всех.
  let ok: boolean
  try {
    const result = await bindings.RATE_LIMIT.check()
    ok = result.ok === true
  } catch {
    return json(503, { error: 'Агент временно недоступен. Попробуйте позже.' })
  }
  if (!ok) {
    return json(429, { error: 'Лимит запросов исчерпан. Попробуйте позже или напишите напрямую.' })
  }

  // 3. Подмена инструкций — отказ без обращения к модели.
  if (!isAllowedQuestion(question)) {
    return json(200, { answer: refusalAnswer(lang), sources: [] })
  }

  // 4. Модель — единственная ветка, которая тратит бюджет.
  //
  // Нечитаемый ответ — это 503, а не «в портфолио этого нет». Если форма ответа
  // разойдётся с ожидаемой (`{ result }` вместо `{ response }`, разрешившийся
  // payload с ошибкой, пустая строка), прежний фолбэк отвечал бы «не в
  // портфолио» на КАЖДЫЙ вопрос, оставаясь при этом 200. Это худший отказ для
  // этой функции: она не ломается, а врёт. Поэтому не-строка и пустая строка
  // уходят в ту же ветку, что и отвергнутый вызов.
  let text: string
  try {
    const out = await bindings.AI.run(MODEL, {
      messages: [
        { role: 'system', content: buildSystemPrompt(lang) },
        { role: 'user', content: question },
      ],
      max_tokens: 512,
    })
    if (typeof out?.response !== 'string' || out.response.trim().length === 0) {
      return json(503, { error: 'Агент временно недоступен. Попробуйте позже.' })
    }
    text = out.response.trim()
  } catch {
    return json(503, { error: 'Агент временно недоступен. Попробуйте позже.' })
  }

  return json(200, { answer: text, sources: selectSources(question, text) })
}
