/**
 * Обвязка e2e-тестов Playwright.
 *
 * Тесты ходят по реально собранному сайту: `webServer` сам собирает проект и
 * поднимает `astro preview`, поэтому проверяется вывод сборки, а не
 * промежуточное состояние dev-сервера. Проверка исходников — дело `vitest`.
 *
 * Браузер берётся уже установленный в системе (`channel: 'chrome'`): отдельная
 * копия Chromium от Playwright не скачивается, третьего браузера в проекте нет.
 */
import { defineConfig, devices } from '@playwright/test'

// `process` не объявлен типами: `@types/node` в проект не установлен, а этот
// файл проверяется `astro check`. Объявление локальное и узкое — ровно то, что
// здесь используется; тянуть целый пакет типов ради одной переменной незачем.
declare const process: { env: Record<string, string | undefined> }

const PORT = 4321

export default defineConfig({
	testDir: './tests/e2e',
	fullyParallel: true,
	reporter: 'list',
	use: {
		baseURL: `http://127.0.0.1:${PORT}`,
		trace: 'on-first-retry',
	},
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], channel: 'chrome' } }],
	webServer: {
		command: `npm run build && npm run preview -- --host 127.0.0.1 --port ${PORT}`,
		url: `http://127.0.0.1:${PORT}`,
		// Локально переиспользование удобно: поднятый preview не гасится между
		// прогонами. В CI — запрещено: сервер на порту мог остаться от прошлой
		// сборки, и тест молча утверждал бы старое состояние против нового кода.
		reuseExistingServer: !process.env.CI,
		timeout: 180_000,
	},
})
