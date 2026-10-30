/**
 * Генератор компактного индекса портфолио для on-site агента.
 *
 * Это обычный Node-модуль, а не часть Astro: он читает коллекции `projects` и
 * `cases` прямо с диска и не импортирует `astro:content`. Причина — юнит-тест
 * (`tests/unit/agent-index.test.ts`) вызывает `buildIndex()` вне контекста Astro,
 * где виртуальный модуль не резолвится вовсе.
 *
 * Выход — `src/generated/agent-index.json`: массив записей `AgentEntry`. Файл
 * машинный и воспроизводимый: те же исходники дают тот же файл, руками его не
 * правят.
 *
 * Приватность. Индекс уезжает в языковую модель, поэтому в нём есть только то,
 * что портфолио и так показывает публично: описание задачи, стек и краткие
 * сводки трудных мест. Здесь нет ни IP-адресов, ни имён хостов, ни ссылок на
 * закрытые репозитории, ни учётных данных — поля `repoUrl` в запись не попадает
 * вообще.
 */
import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const contentDir = join(here, '..', 'src', 'content')
const outFile = join(here, '..', 'src', 'generated', 'agent-index.json')

/**
 * Запись индекса: ровно то, что нужно агенту, и ничего сверх того.
 * @typedef {object} AgentEntry
 * @property {string} slug — kebab-case идентификатор проекта.
 * @property {string} name — отображаемое имя проекта.
 * @property {string} kind — тип проекта (AI, Backend, …).
 * @property {string} visibility — `public` или `private`.
 * @property {string} problem — что решает проект, на обоих языках (ru, затем en).
 * @property {string[]} stack — технологии без дублей.
 * @property {string[]} hardParts — краткие сводки трудных мест кейса (tag + заголовок).
 */

/**
 * Читает все JSON-записи из каталога коллекции.
 * @param {string} dir — абсолютный путь к каталогу.
 * @returns {any[]}
 */
function readCollection(dir) {
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')))
}

/**
 * Убирает дубликаты, сохраняя порядок первого появления.
 * @param {string[]} values
 * @returns {string[]}
 */
function uniq(values) {
  return [...new Set(values)]
}

/**
 * Собирает запись индекса из записи проекта и, если есть, парного кейса.
 * @param {any} project
 * @param {any | undefined} kase
 * @returns {AgentEntry}
 */
function toEntry(project, kase) {
  const problem = `${project.ru.problem}\nEN: ${project.en.problem}`
  if (problem.trim().length <= 20) {
    throw new Error(`Проект ${project.slug}: описание проблемы слишком короткое`)
  }

  const hardParts = kase
    ? uniq([...kase.ru.hardParts, ...kase.en.hardParts].map((h) => `${h.tag}: ${h.title}`))
    : []

  return {
    slug: project.slug,
    name: project.ru.name,
    kind: project.kind,
    visibility: project.visibility,
    problem,
    stack: uniq([...project.ru.stack, ...project.en.stack]),
    hardParts,
  }
}

/**
 * Строит индекс всего портфолио: по одному проекту на запись, в порядке `order`.
 * @returns {AgentEntry[]}
 */
export function buildIndex() {
  const projects = readCollection(join(contentDir, 'projects')).sort((a, b) => a.order - b.order)
  const cases = readCollection(join(contentDir, 'cases'))
  const caseByProject = new Map(cases.map((k) => [k.projectSlug, k]))

  return projects.map((project) => toEntry(project, caseByProject.get(project.slug)))
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href

if (isMain) {
  const index = buildIndex()
  mkdirSync(dirname(outFile), { recursive: true })
  writeFileSync(outFile, `${JSON.stringify(index, null, 2)}\n`, 'utf8')
  process.stdout.write(`agent-index.json: ${index.length} записей, ${JSON.stringify(index).length} символов\n`)
}
