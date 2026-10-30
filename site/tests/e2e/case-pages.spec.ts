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
    }
  })
}

test('несуществующий кейс отдаёт 404', async ({ page }) => {
  const res = await page.goto('/case/not-a-real-case')
  expect(res!.status()).toBe(404)
})
