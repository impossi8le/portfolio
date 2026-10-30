/**
 * Pages Function `POST /api/ask` — адаптер, не логика.
 *
 * Единственная задача — прочитать биндинги из `env`, вытащить идентификатор
 * посетителя и передать управление в `handleAsk`. Никаких решений о лимите,
 * промпте, модели или форме ответа здесь нет: всё это в `src/agent/`, чтобы
 * тестировалось без Cloudflare.
 *
 * Ключа нет и не должно быть. `AI` — биндинг Workers AI (возможность аккаунта,
 * а не учётные данные), `RATE_LIMIT` — KV-namespace. Ни секрета, ни переменной
 * окружения с ключом тут не читается.
 */
import { handleAsk, type AgentBindings, type AiBinding } from '../../src/agent/ask'
import { createKvLimiter, type KvNamespace } from '../../src/agent/rate-limit'

/** Биндинги, объявленные в `wrangler.jsonc`. */
interface Env {
  AI: AiBinding
  RATE_LIMIT: KvNamespace
}

/** Контекст запроса Pages Function — только нужные поля. */
interface PagesContext {
  request: Request
  env: Env
}

export const onRequestPost = async ({ request, env }: PagesContext): Promise<Response> => {
  const body: unknown = await request.json().catch(() => null)
  const visitorId = request.headers.get('CF-Connecting-IP') ?? 'unknown'

  const bindings: AgentBindings = {
    AI: env.AI,
    RATE_LIMIT: createKvLimiter(env.RATE_LIMIT, visitorId),
  }

  return handleAsk(body, bindings)
}
