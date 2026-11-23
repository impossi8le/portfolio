import { describe, it, expect } from 'vitest'
import { getFacts } from '../../src/lib/facts'

describe('getFacts', () => {
  it('возвращает четыре цифры для русского', () => {
    expect(getFacts('ru')).toHaveLength(4)
  })
  it('все значения — числовые строки, не тексты', () => {
    for (const f of getFacts('ru')) expect(f.value).toMatch(/^\d+$/)
  })
  it('русские значения закреплены точно — 14, 42, 288, 8, именно в этом порядке', () => {
    // Проверка «это цифры» пропускает замену 288 на 289. Эти четыре числа —
    // главный аргумент страницы: герой существует, чтобы читатель их сравнил,
    // поэтому они закреплены дословно, а не только по форме.
    expect(getFacts('ru').map((f) => f.value)).toEqual(['14', '42', '288', '8'])
  })
  it('английская версия отличается от русской', () => {
    const ru = getFacts('ru').map((f) => f.label).join()
    const en = getFacts('en').map((f) => f.label).join()
    expect(ru).not.toBe(en)
  })
})
