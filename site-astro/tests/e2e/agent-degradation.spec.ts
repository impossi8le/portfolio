/**
 * Форма агента, её деградация и всё, что происходит вокруг перехода.
 *
 * Два состояния одной и той же страницы: с живым API (маршрут замокан на 200) и
 * с недоступным (503). Во втором форма обязана исчезнуть, а на её месте —
 * остаться рабочая навигация к проектам, а не сообщение о поломке.
 *
 * Маршрут `POST /api/ask` мокается на уровне браузера: локально `astro preview`
 * статику отдаёт, но Pages Functions не выполняет, поэтому настоящей функции тут
 * нет вовсе. Мок даёт оба состояния, недостижимые локально, без поднятия
 * Cloudflare.
 *
 * Вторая половина файла — про то, что видно только в живом браузере: куда уходит
 * фокус, когда исчезает узел, на котором он стоял; закрыта ли кнопка, пока
 * запрос в полёте; показывается ли живой регион до того, как в него пишут. Всё
 * это не проверяется ни разметкой, ни статикой, и ломается тихо.
 *
 * Пробу от настоящего вопроса мок различает по телу запроса: проба шлёт пустой
 * `question`. Без этого различия нельзя одновременно оживить форму (проба) и
 * получить отказ на вопрос.
 */
import { test, expect } from '@playwright/test'
import { PROBE_QUESTION } from '../../src/agent/constants'

test('форма агента работает при живом API', async ({ page }) => {
  await page.route('**/api/ask', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ answer: 'Да, есть кейс про outbox.', sources: ['messengers2amo'] }),
    }),
  )
  await page.goto('/')
  await page.getByPlaceholder(/спросите/i).fill('расскажи про очереди')
  await page.getByRole('button', { name: /спросить/i }).click()
  await expect(page.locator('[data-agent-answer]')).toContainText('outbox')
})

test('поле вопроса ограничено тем же пределом, что и эндпоинт', async ({ page }) => {
  await page.route('**/api/ask', (route) => route.fulfill({ status: 200, body: '{}' }))
  await page.goto('/')
  await expect(page.getByPlaceholder(/спросите/i)).toHaveAttribute('maxlength', '500')
})

test('источники ответа рендерятся ссылками на кейсы', async ({ page }) => {
  await page.route('**/api/ask', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ answer: 'Да, есть кейс про outbox.', sources: ['messengers2amo'] }),
    }),
  )
  await page.goto('/')
  const sources = page.locator('[data-agent-sources]')
  await expect(sources).toBeHidden()
  await page.getByPlaceholder(/спросите/i).fill('расскажи про очереди')
  await page.getByRole('button', { name: /спросить/i }).click()
  await expect(sources.getByRole('link', { name: 'messengers2amo' })).toHaveAttribute('href', '/case/messengers2amo')
})

test('при 429 текст отказа виден, а не теряется вместе с формой', async ({ page }) => {
  await routeAgent(page, {
    status: 429,
    contentType: 'application/json',
    body: JSON.stringify({ error: 'Лимит запросов исчерпан. Попробуйте позже или напишите напрямую.' }),
  })
  await page.goto('/')
  await page.getByPlaceholder(/спросите/i).fill('вопрос')
  await page.getByRole('button', { name: /спросить/i }).click()
  await expect(page.locator('[data-agent-fallback]')).toBeVisible()
  await expect(page.locator('[data-agent-status]')).toContainText('Лимит запросов исчерпан')
})

test('при недоступном API форма скрывается, а список проектов остаётся', async ({ page }) => {
  await page.route('**/api/ask', (route) => route.fulfill({ status: 503, body: '{}' }))
  await page.goto('/')
  await expect(page.locator('[data-agent-form]')).toBeHidden()
  await expect(page.locator('[data-agent-fallback]')).toBeVisible()
  await expect(page.locator('[data-project-card]')).not.toHaveCount(0)
})

/*
 * Живой `route` с ответом на пробу и отказом на сам вопрос. `ask` — то, чем
 * мок отвечает на вопрос; проба всегда оживляет форму.
 */
type Reply = { status: number; body?: string; contentType?: string; delay?: number }
type Runner = { probeDelay?: number; onAsk?: () => void }

async function routeAgent(
  page: import('@playwright/test').Page,
  ask: Reply,
  { probeDelay = 0, onAsk }: Runner = {},
): Promise<void> {
  await page.route('**/api/ask', async (route) => {
    // Проба — не пустой вопрос: она идёт до лимитера и до предохранителя (см.
    // `PROBE_QUESTION`), поэтому мок отличает её по конкретной строке.
    const { question } = route.request().postDataJSON() as { question: string }
    if (question === PROBE_QUESTION) {
      if (probeDelay > 0) await new Promise((r) => setTimeout(r, probeDelay))
      return route.fulfill({ status: 200, body: '{}' })
    }
    onAsk?.()
    if (ask.delay !== undefined) await new Promise((r) => setTimeout(r, ask.delay))
    return route.fulfill({ status: ask.status, body: ask.body ?? '{}', contentType: ask.contentType })
  })
}

const answer = (text: string): Reply => ({
  status: 200,
  contentType: 'application/json',
  body: JSON.stringify({ answer: text }),
})

test('при отказе на вопрос фокус уходит на ссылку заместителя, а не теряется', async ({ page }) => {
  await routeAgent(page, { status: 503 })
  await page.goto('/')
  await page.getByPlaceholder(/спросите/i).fill('вопрос')
  await page.getByRole('button', { name: /спросить/i }).click()
  await expect(page.locator('[data-agent-fallback]')).toBeVisible()
  await expect(page.locator('.fallback-link')).toBeFocused()
})

test('пока запрос в полёте, кнопка отправки закрыта и второго запроса нет', async ({ page }) => {
  let asked = 0
  await routeAgent(page, { ...answer('ok'), delay: 800 }, { onAsk: () => asked++ })
  await page.goto('/')
  await page.getByPlaceholder(/спросите/i).fill('вопрос')
  const submit = page.getByRole('button', { name: /спросить/i })
  await submit.click()
  await expect(submit).toBeDisabled()
  await expect(page.locator('[data-agent-answer]')).toContainText('ok')
  await expect(submit).toBeEnabled()
  expect(asked).toBe(1)
})

test('регион ожидания показывается до записи в него и прячется после ответа', async ({ page }) => {
  await routeAgent(page, { ...answer('ok'), delay: 600 })
  await page.goto('/')
  await page.getByPlaceholder(/спросите/i).fill('вопрос')
  await page.getByRole('button', { name: /спросить/i }).click()
  const status = page.locator('[data-agent-status]')
  await expect(status).toBeVisible()
  await expect(status).toHaveText(/смотрю/i)
  await expect(page.locator('[data-agent-answer]')).toContainText('ok')
  await expect(status).toBeHidden()
})

test('оживление уводит фокус со ссылки, которая вот-вот скроется', async ({ page }) => {
  // Задержка пробы даёт время поставить фокус на ссылку заместителя, пока форма
  // ещё скрыта: без неё оживление успело бы пройти до `focus()`.
  await routeAgent(page, answer('ok'), { probeDelay: 500 })
  await page.goto('/')
  await page.locator('.fallback-link').focus()
  await expect(page.locator('[data-agent-form]')).toBeVisible()
  await expect(page.locator('input[name="question"]')).toBeFocused()
})
