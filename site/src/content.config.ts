/**
 * Подключение коллекций контента к Astro (Content Layer API).
 *
 * Этот файл — тонкая обвязка: он объявляет две коллекции и их загрузчики,
 * а сами Zod-схемы берёт из `src/content/config.ts`. Разделение вынужденное:
 * `astro:content` и `astro/loaders` не резолвятся вне контекста Astro, поэтому
 * модуль со схемами держится от них в стороне — его импортируют и юнит-тест,
 * и скрипт сборки индекса агента.
 *
 * Внимание: Astro 7 отвергает устаревший путь `src/content/config.ts` как файл
 * конфигурации коллекций. Схемы живут там как обычный модуль, а конфигурация —
 * здесь, в `src/content.config.ts`.
 */
import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { projectSchema, caseSchema } from './content/config'

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: projectSchema,
})

const cases = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/cases' }),
  schema: caseSchema,
})

export const collections = { projects, cases }
