/**
 * Проверка перед публикацией: доступность и мобильная вёрстка.
 *
 * Прогоняется по собранному сайту, как и остальные e2e-спеки. Берётся по одной
 * странице каждого типа в обеих локалях: главная несёт островок JavaScript и
 * плотнее всех по разметке, страница кейса — второй по наполнению шаблон. Если
 * нарушение есть в шаблоне, оно здесь и всплывёт; гонять все шестнадцать страниц
 * одного и того же шаблона смысла нет.
 *
 * Порог — только `critical`. Это уровень, который ломает доступность целиком
 * (например, поле без подписи или ссылка без имени), а не вкусовая придирка.
 * Замечания `serious` и ниже остаются в отчёте axe, но тест по ним не краснеет:
 * иначе проверка обрастает исключениями и её перестают читать.
 */
import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const pages = ['/', '/en/', '/case/messengers2amo', '/en/case/messengers2amo']

for (const path of pages) {
  test(`${path} без критичных нарушений доступности`, async ({ page }) => {
    await page.goto(path)
    const { violations } = await new AxeBuilder({ page }).analyze()
    expect(violations.filter(v => v.impact === 'critical')).toEqual([])
  })
  test(`${path} без горизонтальной прокрутки на мобильном`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto(path)
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(1)
  })
}
