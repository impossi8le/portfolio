/**
 * Сетка проектов и фильтр по типу.
 *
 * Проверяется собранный сайт: четырнадцать карточек сетки в состоянии по
 * умолчанию, сужение фильтром по типу и возврат к полному набору кнопкой
 * «Все». Фильтр работает на CSS, поэтому «видимость» здесь — это реальная
 * видимость элемента (`display`), а не отрисованное состояние скрипта.
 *
 * Чипы берутся по `for`/`id`, а не по видимому тексту: подпись «AI и LLM»
 * дословно совпадает с названием группы в матрице стека (раздел «04 — Стек»),
 * и поиск по тексту перестал быть однозначным. `value` чипа — то же значение,
 * что лежит в `data-kind` карточки, и по нему же построены правила скрытия,
 * поэтому `id` здесь — устойчивый якорь, а не привязка к формулировке.
 */
import { test, expect } from '@playwright/test'

/** Чип фильтра по стабильному `id`, который он же передаёт своему `input`. */
const chip = (id: string) => `label[for="project-kind-${id}"]`

test('по умолчанию видны все карточки сетки — их четырнадцать', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('[data-project-card]:visible')).toHaveCount(14)
})

test('фильтр по типу оставляет только совпавшие карточки', async ({ page }) => {
  await page.goto('/')
  await page.click(chip('ai'))
  await expect(page.locator('[data-project-card]:visible').first()).toBeVisible()
  await expect(page.locator('[data-project-card]:visible:not([data-kind="AI"])')).toHaveCount(0)
})

test('сброс возвращает все карточки', async ({ page }) => {
  await page.goto('/')
  const all = await page.locator('[data-project-card]').count()
  await page.click(chip('ai'))
  await page.click(chip('all'))
  await expect(page.locator('[data-project-card]:visible')).toHaveCount(all)
})
