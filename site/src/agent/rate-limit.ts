/**
 * Рейт-лимит агента поверх KV.
 *
 * Две границы, обе — предохранители от счёта на бесплатном тарифе, а не
 * механика справедливости:
 *  - на посетителя в сутки (`PER_VISITOR_DAILY`) — один человек, нажимающий
 *    «спросить» подряд, не выедает день для всех;
 *  - глобальный на сутки (`GLOBAL_DAILY`) — потолок по всему сайту; он и есть
 *    настоящий предохранитель бюджета, потому что IP-лимит обходится сменой IP.
 *
 * Числа. План и дизайн задают механизм, но оставляют значение как «N запросов
 * на IP в сутки и общий дневной потолок» — конкретных чисел в плане нет.
 * Взяты консервативные значения, рассчитанные на демо для единичных
 * посетителей и на защиту бесплатного лимита Workers AI, а не на поток:
 * 20 на посетителя и 200 на сайт в сутки. Поднимать их — решение владельца.
 *
 * Отказоустойчивость. `check()` намеренно ничего не ловит: если KV недоступен,
 * ошибка выходит наружу, `handleAsk` превращает её в 503, и агент закрывается
 * (fail closed). Молчаливое «пропустить всех при сбое хранилища» превратило бы
 * сбой KV в открытую дверь с языковой моделью за ней и в открытый счёт.
 *
 * Известное ограничение: read-modify-write не атомарен, при гонке двух
 * параллельных запросов одного посетителя счётчик может недосчитать один
 * запрос. Для предохранителя бюджета это допустимо и не «дыра» — потолок
 * остаётся на два порядка выше реального трафика визитки.
 */

/** Запросов на одного посетителя в сутки. */
export const PER_VISITOR_DAILY = 20

/** Запросов на весь сайт в сутки. */
export const GLOBAL_DAILY = 200

/** Сколько секунд живёт счётчик. Двое суток — сутки окна плюс запас на TTL-лаг. */
const COUNTER_TTL_SECONDS = 2 * 24 * 60 * 60

/** Минимум KV, который нужен лимитеру. Совпадает с биндингом `RATE_LIMIT`. */
export interface KvNamespace {
  get(key: string): Promise<string | null>
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>
}

/** Ограничитель, который видит `handleAsk`. Проверка без аргументов — посетитель уже зашит. */
export interface RateLimiter {
  check(): Promise<{ ok: boolean }>
}

/** Счётчик из KV: пустое значение или мусор читаются как ноль. */
function toCount(raw: string | null): number {
  const n = Number.parseInt(raw ?? '0', 10)
  return Number.isFinite(n) && n > 0 ? n : 0
}

/**
 * Собирает ограничитель, привязанный к конкретному посетителю.
 *
 * `now` вынесен параметром ради тестируемости: ключ окна — UTC-сутки, и в тесте
 * дату нужно подменить, не трогая системные часы. `visitorId` приходит из
 * адаптера (`CF-Connecting-IP`); всё, что знает о политике лимита, живёт здесь.
 */
export function createKvLimiter(kv: KvNamespace, visitorId: string, now: Date = new Date()): RateLimiter {
  const day = now.toISOString().slice(0, 10)
  const visitorKey = `rl:v1:${day}:ip:${visitorId}`
  const globalKey = `rl:v1:${day}:global`

  return {
    async check() {
      const [visitorRaw, globalRaw] = await Promise.all([kv.get(visitorKey), kv.get(globalKey)])
      const visitorCount = toCount(visitorRaw)
      const globalCount = toCount(globalRaw)

      if (visitorCount >= PER_VISITOR_DAILY || globalCount >= GLOBAL_DAILY) {
        return { ok: false }
      }

      // Инкремент до вызова модели: сорвавшийся запрос к AI тоже стоит денег,
      // поэтому считаем попытку, а не успешный ответ.
      await Promise.all([
        kv.put(visitorKey, String(visitorCount + 1), { expirationTtl: COUNTER_TTL_SECONDS }),
        kv.put(globalKey, String(globalCount + 1), { expirationTtl: COUNTER_TTL_SECONDS }),
      ])

      return { ok: true }
    },
  }
}
