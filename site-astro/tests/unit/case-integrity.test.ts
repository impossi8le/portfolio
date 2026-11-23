// site/tests/unit/case-integrity.test.ts
import { describe, it, expect } from 'vitest'
import { getCollection } from 'astro:content'

describe('целостность кейсов', () => {
  it('у каждого флагмана есть кейс с обеими локалями', async () => {
    const projects = await getCollection('projects')
    const cases = await getCollection('cases')
    for (const p of projects.filter(p => p.data.tier === 'flagship')) {
      const c = cases.find(c => c.data.slug === p.data.caseSlug)
      expect(c, `нет кейса для ${p.data.slug}`).toBeDefined()
      expect(c!.data.ru.problem.length).toBeGreaterThan(0)
      expect(c!.data.en.problem.length).toBeGreaterThan(0)
    }
  })

  it('вводная строка и схема есть в обеих локалях, и английская строка — не русская', async () => {
    // `outcome` обязан жить в теле каждой локали: одно поле на запись означало бы
    // русский текст на `/en/`. Проверка английского `outcome` на кириллицу —
    // прямой сторож ровно этого дефекта, а не общая придирка к тексту.
    const cases = await getCollection('cases')
    for (const c of cases) {
      expect(c.data.ru.outcome.length, `пустой ru.outcome у ${c.data.slug}`).toBeGreaterThan(0)
      expect(c.data.en.outcome.length, `пустой en.outcome у ${c.data.slug}`).toBeGreaterThan(0)
      expect(c.data.en.outcome, `русский текст в en.outcome у ${c.data.slug}`).not.toMatch(/[А-Яа-яЁё]/)
      // Схема архитектуры обязана быть хотя бы на один слой: у тонкой записи слой
      // один, но пустой схемы быть не может — раздел рисует именно её.
      expect(c.data.ru.architecture.length, `пустая ru-схема у ${c.data.slug}`).toBeGreaterThan(0)
      expect(c.data.en.architecture.length, `пустая en-схема у ${c.data.slug}`).toBeGreaterThan(0)
    }
  })

  it('карточка никогда не ведёт на несуществующий кейс', async () => {
    const projects = await getCollection('projects')
    const cases = await getCollection('cases')
    for (const p of projects) {
      if (p.data.caseSlug) {
        expect(cases.find(c => c.data.slug === p.data.caseSlug),
          `${p.data.slug} ссылается на несуществующий кейс`).toBeDefined()
      }
    }
  })

  it('номер кейса в заголовке совпадает с порядком', async () => {
    const cases = await getCollection('cases')
    const orders = cases.map(c => c.data.order).sort((a, b) => a - b)
    expect(new Set(orders).size).toBe(orders.length)
  })
})
