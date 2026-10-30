import { describe, it, expect } from 'vitest'
import {
  SITE_URL,
  SITE_NAME,
  SITE_LANG_DEFAULT,
  CONTACT_TELEGRAM_URL,
  CONTACT_EMAIL,
  RESUME_URL,
} from '../../src/config/site'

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
  it('контактные ссылки заполнены непустыми строками', () => {
    expect(CONTACT_TELEGRAM_URL.length).toBeGreaterThan(0)
    expect(CONTACT_EMAIL.length).toBeGreaterThan(0)
    expect(RESUME_URL.length).toBeGreaterThan(0)
  })
})
