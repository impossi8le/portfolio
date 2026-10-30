import { describe, it, expect } from 'vitest'
import { localizePath, otherLang } from '../../src/i18n/routes'
import { t } from '../../src/i18n/ui'

describe('localizePath', () => {
  it('русский — без префикса', () => {
    expect(localizePath('case/gantt-ai-plan', 'ru')).toBe('/case/gantt-ai-plan')
  })
  it('английский — с префиксом en', () => {
    expect(localizePath('case/gantt-ai-plan', 'en')).toBe('/en/case/gantt-ai-plan')
  })
  it('корень не превращается в двойной слэш', () => {
    expect(localizePath('', 'ru')).toBe('/')
    expect(localizePath('', 'en')).toBe('/en/')
  })
  it('otherLang меняет локаль на противоположную', () => {
    expect(otherLang('ru')).toBe('en')
    expect(otherLang('en')).toBe('ru')
  })
})

describe('t', () => {
  it('возвращает строку своей локали', () => {
    expect(t('ru', 'lang.name')).toBe('RU')
    expect(t('en', 'lang.name')).toBe('EN')
  })
  it('бросает исключение на отсутствующий ключ — молчаливый фолбэк запрещён', () => {
    expect(() => t('en', 'home.нет-такого-ключа')).toThrow()
  })
})
