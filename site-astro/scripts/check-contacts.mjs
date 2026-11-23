/**
 * Ворота публикации: контактные значения не должны быть заглушками.
 *
 * Включены в `npm run build` — тот самый шаг, из которого получается `dist`
 * для любого пути деплоя: ручного `npx wrangler pages deploy dist` и CI.
 * Поэтому опубликовать `t.me/CHANGE_ME`, `hello@example.com` или ссылку на
 * отсутствующий `resume.pdf` нельзя, не пройдя эту проверку.
 *
 * `npm run build:test` пропускает её намеренно: это сборка для e2e и Lighthouse,
 * она не публикуется и должна работать, пока владелец не дал реальные контакты.
 *
 * Значения читаются из исходника регулярным выражением, а не импортом: файл —
 * TypeScript, а этот скрипт запускается обычным Node до Astro. Имена констант
 * фиксированы, и если одна из них исчезнет, скрипт падает так же громко.
 */
import { existsSync, readFileSync } from 'node:fs'

const sourceUrl = new URL('../src/config/site.ts', import.meta.url)
const resumeUrl = new URL('../public/resume.pdf', import.meta.url)

const PLACEHOLDER_MARKERS = [/change[_-]?me/i, /example\.com/i, /replace[_-]?me/i, /\btodo\b/i, /\btbd\b/i]

const CONSTANTS = ['CONTACT_TELEGRAM_URL', 'CONTACT_EMAIL', 'RESUME_URL']

const source = readFileSync(sourceUrl, 'utf8')
const problems = []

for (const name of CONSTANTS) {
  const match = source.match(new RegExp(`${name}[^=]*=\\s*'([^']*)'`))
  if (match === null) {
    problems.push(`${name}: не найдена в src/config/site.ts`)
    continue
  }
  const value = match[1]
  const marker = PLACEHOLDER_MARKERS.find((pattern) => pattern.test(value))
  if (marker !== undefined) problems.push(`${name} = ${JSON.stringify(value)} — заглушка (${marker})`)
}

if (!existsSync(resumeUrl)) {
  problems.push(`public/resume.pdf отсутствует, а RESUME_URL на него ссылается`)
}

if (problems.length > 0) {
  console.error('Публикация остановлена: контакты всё ещё заглушки.')
  for (const problem of problems) console.error(`  - ${problem}`)
  console.error('\nЗамените значения в src/config/site.ts и добавьте public/resume.pdf.')
  console.error('Для локальной сборки без публикации используйте `npm run build:test`.')
  process.exit(1)
}

console.log('Контакты заполнены, resume.pdf на месте.')