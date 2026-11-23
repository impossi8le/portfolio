import { describe, it, expect } from 'vitest'
import { getStack } from '../../src/lib/stack'

describe('getStack', () => {
  it('возвращает шесть групп', () => {
    expect(getStack('ru')).toHaveLength(6)
  })
  it('каждая группа непустая', () => {
    for (const g of getStack('ru')) expect(g.items.length).toBeGreaterThan(2)
  })
  it('в стеке есть MCP — ключевая технология для вакансии', () => {
    const all = getStack('ru').flatMap(g => g.items).join(' ')
    expect(all).toContain('MCP')
  })
})
