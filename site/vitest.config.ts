import { defineConfig } from 'vitest/config'

/**
 * Vitest запускает только юнит-тесты из `tests/unit`.
 *
 * E2E-спецификации в `tests/e2e` принадлежат Playwright: у них другой раннер,
 * другие глобалы (`test`/`expect` из `@playwright/test`) и живой браузер. Без
 * этого include`а vitest по умолчанию собирает и их, пытается выполнить в своей
 * среде и падает — то есть ломает `npm test` после появления первой e2e-спеки.
 */
export default defineConfig({
	test: {
		include: ['tests/unit/**/*.test.ts'],
	},
})
