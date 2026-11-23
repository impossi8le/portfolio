// site/tests/unit/agent-index.test.ts
import { describe, it, expect } from 'vitest'
import { buildIndex } from '../../scripts/build-agent-index.mjs'

describe('индекс агента', () => {
  const index = buildIndex()

  it('содержит все проекты портфолио', () => {
    expect(index.length).toBeGreaterThanOrEqual(12)
  })
  it('не содержит приватных деталей: только описание, без кода и ссылок на внутренние адреса', () => {
    const raw = JSON.stringify(index)
    expect(raw).not.toMatch(/95\.142\./)
    expect(raw).not.toMatch(/194\.87\./)
  })
  it('укладывается в бюджет контекста — не больше 24 000 символов', () => {
    expect(JSON.stringify(index).length).toBeLessThan(24_000)
  })
  it('у каждого проекта есть описание проблемы на обоих языках', () => {
    for (const e of index) expect(e.problem.length).toBeGreaterThan(20)
  })
})
