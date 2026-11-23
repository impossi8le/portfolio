// site/tests/e2e/case-pages.spec.ts
import { test, expect } from '@playwright/test'

const slugs = [
  'ai-card-generator', 'messengers2amo', 'gantt-ai-plan', 'vpn-app-design',
  'gitdashboard', 'hybrid-algo-trading', 'menschannels',
]

for (const slug of slugs) {
  test(`кейс ${slug} открывается на обеих локалях`, async ({ page }) => {
    for (const prefix of ['', '/en/']) {
      const res = await page.goto(`${prefix}case/${slug}`)
      expect(res!.status()).toBe(200)
      await expect(page.locator('h1')).not.toBeEmpty()
      await expect(page.locator('[data-hard-part]')).not.toHaveCount(0)
      // Схема архитектуры — не украшение: у каждого кейса обязан быть хотя бы
      // один слой, иначе раздел «Что под капотом» молча выродится в заголовок.
      await expect(page.locator('[data-arch-layer]')).not.toHaveCount(0)
      // Вводная строка локализована: на `/en/` в ней не должно быть кириллицы.
      if (prefix === '/en/') {
        await expect(page.locator('p.result')).not.toContainText(/[А-Яа-яЁё]/)
      }
    }
  })
}

test('несуществующий кейс отдаёт 404', async ({ page }) => {
  const res = await page.goto('/case/not-a-real-case')
  expect(res!.status()).toBe(404)
})
