/**
 * Форма агента и её деградация.
 *
 * Два состояния одной и той же страницы: с живым API (маршрут замокан на 200) и
 * с недоступным (503). Во втором форма обязана исчезнуть, а на её месте —
 * остаться рабочая навигация к проектам, а не сообщение о поломке.
 *
 * Маршрут `POST /api/ask` мокается на уровне браузера: локально `astro preview`
 * статику отдаёт, но Pages Functions не выполняет, поэтому настоящей функции тут
 * нет вовсе. Мок даёт оба состояния, недостижимые локально, без поднятия
 * Cloudflare.
 */
import { test, expect } from '@playwright/test'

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

test('при недоступном API форма скрывается, а список проектов остаётся', async ({ page }) => {
  await page.route('**/api/ask', (route) => route.fulfill({ status: 503, body: '{}' }))
  await page.goto('/')
  await expect(page.locator('[data-agent-form]')).toBeHidden()
  await expect(page.locator('[data-agent-fallback]')).toBeVisible()
  await expect(page.locator('[data-project-card]')).not.toHaveCount(0)
})
