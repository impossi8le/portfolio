/**
 * Доступ к кейсам для страниц.
 *
 * Тонкая обёртка над `astro:content`, парная `content.ts`: страница кейса не
 * должна знать ни о сортировке, ни о том, что кейс связан с проектом через
 * `projectSlug`. Сортировка — по `order`, потому что «следующий кейс» в подвале
 * страницы и нумерация в шапке задаются данными, а не порядком файлов на диске.
 */
import { getCollection } from 'astro:content'
import type { CollectionEntry } from 'astro:content'
import type { CaseBody } from '../content/config'
import type { Lang } from '../i18n/routes'

/**
 * Все кейсы, отсортированные по `order`. Единый источник порядка: и страница
 * кейса, и ссылка «следующий кейс» берут последовательность отсюда, поэтому
 * разъехаться они не могут.
 */
export async function getCasesSorted(): Promise<CollectionEntry<'cases'>[]> {
  const cases = await getCollection('cases')
  return cases.sort((a, b) => a.data.order - b.data.order)
}

/**
 * Тело кейса проекта для локали. Возвращает `null`, когда у проекта нет кейса —
 * вызывающий код обязан обработать этот случай, а не падать: карточки сетки
 * существуют и без кейса.
 *
 * Ищется по `projectSlug`, а не по совпадению имён файлов: связь «проект → кейс»
 * объявлена данными в обе стороны (`project.caseSlug` и `case.projectSlug`), и
 * здесь используется сторона кейса.
 */
export async function getCaseForProject(projectSlug: string, lang: Lang): Promise<CaseBody | null> {
  const cases = await getCollection('cases')
  const found = cases.find((entry) => entry.data.projectSlug === projectSlug)
  return found === undefined ? null : found.data[lang]
}

/**
 * Следующий кейс по кругу для кейса с данным `order`. Возвращает `null`, когда
 * кейс единственный: подвал тогда не выдумывает ссылку, а молчит.
 */
export function getNextCase(
  cases: CollectionEntry<'cases'>[],
  order: number,
): CollectionEntry<'cases'> | null {
  if (cases.length < 2) return null
  const index = cases.findIndex((entry) => entry.data.order === order)
  if (index === -1) return null
  return cases[(index + 1) % cases.length]
}
