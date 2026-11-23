import { test, expect } from '@playwright/test'

test('конвейер показывает шесть ролей в правильном порядке', async ({ page }) => {
  await page.goto('/')
  const roles = page.locator('[data-role]')
  await expect(roles).toHaveCount(6)
  await expect(roles).toHaveText([
    'Аналитик', 'Архитектор', 'Согласователь', 'Разработчик', 'DevOps', 'QA',
  ])
})

test('в секции есть граница ответственности человека', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('[data-pipeline-note]')).toContainText('человек')
})

test('конвейер отрисован и на английской странице', async ({ page }) => {
  await page.goto('/en/')
  const roles = page.locator('[data-role]')
  await expect(roles).toHaveCount(6)
  await expect(roles).toHaveText([
    'Analyst', 'Architect', 'Approver', 'Developer', 'DevOps', 'QA',
  ])
})
