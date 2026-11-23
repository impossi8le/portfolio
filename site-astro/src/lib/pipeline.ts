/**
 * Конвейер разработки — данные, а не разметка.
 *
 * Шесть ролей (название и подпись) и полоса инструментов лежат в
 * `content/pipeline.json`, обе локали в одном файле, как у фактов героя. Порядок
 * ролей — это и есть смысл блока, поэтому он хранится в данных и не сортируется
 * нигде дальше.
 */
import type { Lang } from '../i18n/routes'
import pipeline from '../content/pipeline.json'

/** Одна роль конвейера: название, подпись и флаг акцента, как в макете. */
export interface PipelineRole {
  /** Видимое название роли; совпадает у всех локалей по смыслу, не по буквам. */
  name: string
  /** Одна-две строки: что роль отдаёт дальше по цепочке. */
  caption: string
  /** Выделена ли роль рамкой акцента (в макете — «Согласователь»). */
  highlighted?: boolean
}

/** Конвейер целиком: роли в порядке прохождения и полоса инструментов. */
export interface Pipeline {
  roles: PipelineRole[]
  tools: string[]
}

/**
 * `Record<Lang, Pipeline>` заставляет файл данных нести ровно обе локали:
 * третья локаль или пропущенная — ошибка `astro check`, а не пустой ряд ролей.
 */
const PIPELINE: Record<Lang, Pipeline> = pipeline

/** Роли и инструменты конвейера для локали, в порядке макета. */
export function getPipeline(lang: Lang): Pipeline {
  return PIPELINE[lang]
}
