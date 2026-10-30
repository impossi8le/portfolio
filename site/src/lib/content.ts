/**
 * Доступ к контенту для страниц.
 *
 * Тонкие обёртки над `astro:content`: страница не должна знать ни о сортировке,
 * ни о том, как именно называется поле-ссылка. Обе функции асинхронные —
 * таков `getCollection` в Content Layer API.
 */
import { getCollection, getEntry } from 'astro:content'
import type { CollectionEntry } from 'astro:content'
import type { ProjectTier } from '../content/config'

/**
 * Проекты заданного тира, отсортированные по `order` — порядок в сетке задаётся
 * данными, а не порядком файлов на диске.
 */
export async function getProjectsByTier(tier: ProjectTier): Promise<CollectionEntry<'projects'>[]> {
  const projects = await getCollection('projects', (entry) => entry.data.tier === tier)
  return projects.sort((a, b) => a.data.order - b.data.order)
}

/**
 * Кейс по его `slug`. Возвращает `undefined`, если кейса нет: во флагманах он
 * обязателен схемой, но вызывающий код всё равно обязан обработать отсутствие,
 * а не падать.
 */
export async function getCaseBySlug(slug: string): Promise<CollectionEntry<'cases'> | undefined> {
  return getEntry('cases', slug)
}
