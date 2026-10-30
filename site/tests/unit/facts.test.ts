import { describe, it, expect } from 'vitest'
import { getFacts } from '../../src/lib/facts'

describe('getFacts', () => {
  it('возвращает четыре цифры для русского', () => {
    expect(getFacts('ru')).toHaveLength(4)
  })
  it('все значения — числовые строки, не тексты', () => {
    for (const f of getFacts('ru')) expect(f.value).toMatch(/^\d+$/)
  })
  it('английская версия отличается от русской', () => {
    const ru = getFacts('ru').map((f) => f.label).join()
    const en = getFacts('en').map((f) => f.label).join()
    expect(ru).not.toBe(en)
  })
})
