import { describe, it, expect } from 'vitest'
import { SITE_URL, SITE_NAME, SITE_LANG_DEFAULT } from '../../src/config/site'

describe('site config', () => {
  it('SITE_URL абсолютный и без завершающего слэша', () => {
    expect(SITE_URL).toMatch(/^https:\/\//)
    expect(SITE_URL.endsWith('/')).toBe(false)
  })
  it('локаль по умолчанию — русский', () => {
    expect(SITE_LANG_DEFAULT).toBe('ru')
  })
  it('имя сайта непустое', () => {
    expect(SITE_NAME.length).toBeGreaterThan(0)
  })
})
