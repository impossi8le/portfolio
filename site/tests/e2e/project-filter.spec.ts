/**
 * Сетка проектов и фильтр по типу.
 *
 * Проверяется собранный сайт: четырнадцать карточек сетки в состоянии по
 * умолчанию, сужение фильтром по типу и возврат к полному набору кнопкой
 * «Все». Фильтр работает на CSS, поэтому «видимость» здесь — это реальная
 * видимость элемента (`display`), а не отрисованное состояние скрипта.
 */
import { test, expect } from '@playwright/test'

test('по умолчанию видны все карточки сетки — их четырнадцать', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('[data-project-card]:visible')).toHaveCount(14)
})

test('фильтр по типу оставляет только совпавшие карточки', async ({ page }) => {
  await page.goto('/')
  await page.getByText('AI и LLM', { exact: true }).click()
  await expect(page.locator('[data-project-card]:visible').first()).toBeVisible()
  await expect(page.locator('[data-project-card]:visible:not([data-kind="AI"])')).toHaveCount(0)
})

test('сброс возвращает все карточки', async ({ page }) => {
  await page.goto('/')
  const all = await page.locator('[data-project-card]').count()
  await page.getByText('AI и LLM', { exact: true }).click()
  await page.getByText('Все', { exact: true }).click()
  await expect(page.locator('[data-project-card]:visible')).toHaveCount(all)
})
