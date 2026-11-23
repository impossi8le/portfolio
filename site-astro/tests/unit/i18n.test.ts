import { describe, it, expect, expectTypeOf } from 'vitest'
import { localizePath, otherLang } from '../../src/i18n/routes'
import type { Lang } from '../../src/i18n/routes'
import { t } from '../../src/i18n/ui'
import { SITE_LANG_DEFAULT } from '../../src/config/site'

/** Исходник `routes.ts` как строка — для сторожевого теста ниже. */
const routesSource = (
  import.meta.glob('../../src/i18n/routes.ts', {
    query: '?raw',
    import: 'default',
    eager: true,
  }) as Record<string, string>
)['../../src/i18n/routes.ts']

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

describe('единственный источник истины для локали по умолчанию', () => {
  it('Lang остаётся объединением локалей и не размывается до string', () => {
    // Если бы константа в site.ts перестала быть литеральным типом, Lang тихо
    // стал бы `string` и проверка локалей исчезла бы. Эта строка ловит это на
    // `astro check`. Смена языка по умолчанию требует явной правки объединения.
    expectTypeOf<Lang>().toEqualTypeOf<'ru' | 'en'>()
  })
  it('routes.ts не задаёт локаль по умолчанию собственным литералом', () => {
    // Второй литерал не должен завестись заново: локаль по умолчанию живёт
    // ровно в одном месте — в константе `site.ts`.
    expect(routesSource).toBeTruthy()
    expect(routesSource).not.toMatch(/['"]ru['"]/)
  })
  it('маршруты строятся от site.ts, а не от копии значения', () => {
    expect(localizePath('case/x', SITE_LANG_DEFAULT)).toBe('/case/x')
    expect(localizePath('', SITE_LANG_DEFAULT)).toBe('/')
    expect(otherLang(SITE_LANG_DEFAULT)).not.toBe(SITE_LANG_DEFAULT)
    // локаль по умолчанию — единственная, что идёт без префикса
    expect(localizePath('case/x', otherLang(SITE_LANG_DEFAULT))).not.toBe('/case/x')
  })
})
