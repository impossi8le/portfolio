import { configDefaults, defineConfig } from 'vitest/config'

/**
 * Vitest запускает юнит-тесты, исключая e2e.
 *
 * E2E-спецификации в `tests/e2e` принадлежат Playwright: у них другой раннер,
 * другие глобалы (`test`/`expect` из `@playwright/test`) и живой браузер, поэтому
 * vitest обязан их пропускать — иначе `npm test` падает после появления первой
 * e2e-спеки.
 *
 * Исключение, а не `include`-белый список: белый список молча не запускает
 * юнит-тест, положенный вне `tests/unit` (например рядом с исходником), и это
 * остаётся незамеченным. С исключением работает обычное обнаружение vitest по
 * умолчанию, и новый юнит-тест подхватывается там, где бы он ни лежал.
 *
 * `configDefaults.exclude` обязателен: собственный `exclude` заменяет дефолтный
 * целиком, и без него vitest идёт в `node_modules` и запускает чужие тесты.
 */
export default defineConfig({
	test: {
		exclude: [...configDefaults.exclude, 'tests/e2e/**'],
	},
})
