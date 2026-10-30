/**
 * Схемы контента: проекты и кейсы.
 *
 * Здесь лежат только Zod-схемы и выведенные из них типы — ни одного импорта из
 * `astro:content`. Причина в том, что этот модуль обязан быть обычным
 * TypeScript-модулем: его импортирует и юнит-тест под чистым Vitest, и
 * скрипт сборки индекса агента, работающий как обычный Node-модуль. Виртуальный
 * модуль `astro:content` вне контекста Astro не резолвится, поэтому коллекции
 * подключаются отдельно — в `src/content.config.ts`.
 *
 * Обе локали обязательны на каждой записи: кейс без английской версии должен
 * ломать сборку, а не молча показывать русский текст на `/en/`.
 */
import { z } from 'zod'

/** Метрика: крупное значение и подпись под ним. */
export const metricSchema = z.object({
  value: z.string().trim().min(1),
  label: z.string().trim().min(1),
})

/** Тип проекта — он же фильтр в сетке на главной. */
export const projectKindSchema = z.enum(['AI', 'Backend', 'Frontend', 'Mobile', 'Infra', 'Docs'])

/** Тир проекта: четыре флагмана с кейсами и четырнадцать карточек сетки. */
export const projectTierSchema = z.enum(['flagship', 'grid'])

/** Видимость: открыт ли код рекрутеру или доступно только описание. */
export const projectVisibilitySchema = z.enum(['public', 'private'])

/** Тексты одной локали карточки проекта. */
const projectLocaleSchema = z.object({
  /** Отображаемое имя проекта (не путать со `slug`). */
  name: z.string().trim().min(1),
  /** Одна-две строки: какую задачу решает проект. */
  problem: z.string().trim().min(1),
  /** Стек — хотя бы одна технология; пустой массив не принимается. */
  stack: z.array(z.string().trim().min(1)).min(1),
  /** Цифры карточки; у части проектов их может не быть, поэтому массив свободен. */
  metrics: z.array(metricSchema),
})

/**
 * Запись коллекции `projects`. Условные требования выражены в `superRefine`:
 * публичный проект обязан иметь `repoUrl`, флагман — `caseSlug`. Базовые поля
 * описаны здесь, потому что Zod не умеет делать их условно-обязательными при
 * объявлении.
 */
export const projectSchema = z
  .object({
    /** kebab-case, совпадает с именем файла. */
    slug: z.string().trim().min(1),
    tier: projectTierSchema,
    kind: projectKindSchema,
    visibility: projectVisibilitySchema,
    /** Обязателен при `visibility === 'public'`. */
    repoUrl: z.url().optional(),
    /** Обязателен при `tier === 'flagship'`; ссылка на запись коллекции `cases`. */
    caseSlug: z.string().trim().min(1).optional(),
    /** Порядок в сетке; уникальность и непрерывность — забота задач потребителей. */
    order: z.number().int().nonnegative(),
    ru: projectLocaleSchema,
    en: projectLocaleSchema,
  })
  .superRefine((value, ctx) => {
    if (value.visibility === 'public' && value.repoUrl === undefined) {
      ctx.addIssue({
        code: 'custom',
        path: ['repoUrl'],
        message: 'repoUrl обязателен для проекта с visibility: "public"',
      })
    }
    if (value.tier === 'flagship' && value.caseSlug === undefined) {
      ctx.addIssue({
        code: 'custom',
        path: ['caseSlug'],
        message: 'caseSlug обязателен для проекта с tier: "flagship"',
      })
    }
  })

/** Ключевая развилка кейса: заголовок, суть и обоснование. */
export const decisionSchema = z.object({
  title: z.string().trim().min(1),
  body: z.string().trim().min(1),
  why: z.string().trim().min(1),
})

/** Трудный момент кейса: ярлык, заголовок и что именно было трудно. */
export const hardPartSchema = z.object({
  tag: z.string().trim().min(1),
  title: z.string().trim().min(1),
  body: z.string().trim().min(1),
})

/** Узел схемы архитектуры: компонент и необязательная подпись под ним. */
export const architectureBoxSchema = z.object({
  /** Что за компонент — имя технологии или узла. */
  title: z.string().trim().min(1),
  /** Пояснение под именем; в макете есть у части узлов. */
  note: z.string().trim().min(1).optional(),
  /** Ведущий узел схемы: в макете такой один, ради него узел и выделяется. */
  highlight: z.boolean().optional(),
})

/**
 * Слой схемы архитектуры: подпись слоя (его роль) и упорядоченный ряд узлов.
 * Порядок слоёв — порядок отрисовки сверху вниз.
 */
export const architectureLayerSchema = z.object({
  /** Роль слоя: «Интерфейс», «Хранилище» и т. п. */
  label: z.string().trim().min(1),
  /** Узлы слоя; пустой слой не принимается — он ничего не значит. */
  boxes: z.array(architectureBoxSchema).min(1),
})

/**
 * Тело кейса для одной локали — повторяет структуру утверждённого макета:
 * проблема → ограничения → решения → что под капотом → что было трудно →
 * результат. Каждый раздел обязан быть непустым.
 */
export const caseBodySchema = z.object({
  /**
   * Одна строка результата под заголовком. Живёт в теле, а не в записи: это
   * проза, и на английской странице обязана быть английская строка, а не
   * русская. Один `outcome` на запись означал бы русский текст на `/en/`.
   */
  outcome: z.string().trim().min(1),
  /** Роль автора в проекте. */
  role: z.string().trim().min(1),
  /** Стек одной строкой, как в шапке кейса. */
  stack: z.string().trim().min(1),
  /** Статус проекта (одна строка под метаданными). */
  status: z.string().trim().min(1),
  /** Абзацы раздела «Проблема». */
  problem: z.array(z.string().trim().min(1)).min(1),
  /** Пункты раздела «Ограничения». */
  constraints: z.array(z.string().trim().min(1)).min(1),
  /** 3–5 развилок; минимум одна требуется схемой. */
  decisions: z.array(decisionSchema).min(1),
  /** Схема раздела «Что под капотом»: минимум один слой. */
  architecture: z.array(architectureLayerSchema).min(1),
  /** Подпись под схемой (технологии сопровождения); необязательна. */
  architectureCaption: z.string().trim().min(1).optional(),
  /** Реальные баги и находки; минимум одна требуется схемой. */
  hardParts: z.array(hardPartSchema).min(1),
  /** Цифры раздела «Результат». */
  metrics: z.array(metricSchema).min(1),
  /** Один абзац-вывод (в макете — врезка `.pull`). */
  conclusion: z.string().trim().min(1),
})

/** Запись коллекции `cases`. */
export const caseSchema = z.object({
  /** kebab-case, совпадает с именем файла и со `caseSlug` проекта. */
  slug: z.string().trim().min(1),
  /** Ссылка на запись коллекции `projects`. */
  projectSlug: z.string().trim().min(1),
  /** Номер кейса в шапке; уникальность проверяется в задачах потребителей. */
  order: z.number().int().nonnegative(),
  ru: caseBodySchema,
  en: caseBodySchema,
})

/** Запись проекта, выведенная из схемы. */
export type Project = z.infer<typeof projectSchema>
/** Тип проекта — он же значение фильтра. */
export type ProjectKind = z.infer<typeof projectKindSchema>
/** Тир проекта. */
export type ProjectTier = z.infer<typeof projectTierSchema>
/** Запись кейса, выведенная из схемы. */
export type Case = z.infer<typeof caseSchema>
/** Тело кейса для одной локали. */
export type CaseBody = z.infer<typeof caseBodySchema>
/** Метрика. */
export type Metric = z.infer<typeof metricSchema>
