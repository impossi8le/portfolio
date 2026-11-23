/**
 * Цифры героя — данные, а не разметка.
 *
 * Значение и подпись хранятся отдельно, обе локали лежат в одном файле
 * `content/facts.json`. Форму записи не объявляем заново: она уже описана
 * типом `Metric` в `content/config.ts`, и второй такое же описание неизбежно
 * разошлось бы с первым.
 */
import type { Lang } from '../i18n/routes'
import type { Metric } from '../content/config'
import facts from '../content/facts.json'

/**
 * Факты по локалям. Тип `Record<Lang, Metric[]>` заставляет файл данных нести
 * ровно обе локали: добавление третьей или пропуск одной — ошибка `astro check`,
 * а не пустой блок на странице.
 */
const FACTS: Record<Lang, Metric[]> = facts

/** Четыре цифры героя для локали, в порядке макета. */
export function getFacts(lang: Lang): Metric[] {
  return FACTS[lang]
}
