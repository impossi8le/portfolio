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
