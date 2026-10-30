// site/tests/unit/content-schema.test.ts
import { describe, it, expect } from 'vitest'
import { projectSchema } from '../../src/content/config'

const valid = {
  slug: 'messengers2amo', tier: 'flagship', kind: 'Backend',
  visibility: 'public', repoUrl: 'https://github.com/impossi8le/messengers2amo',
  caseSlug: 'messengers2amo', order: 2,
  ru: { name: 'Messengers2amo', problem: 'Шлюз мессенджеров для amoCRM', stack: ['Node.js'], metrics: [] },
  en: { name: 'Messengers2amo', problem: 'Messaging gateway for amoCRM', stack: ['Node.js'], metrics: [] },
}

describe('projectSchema', () => {
  it('принимает корректную запись', () => {
    expect(projectSchema.safeParse(valid).success).toBe(true)
  })
  it('отклоняет запись без английской локали', () => {
    const { en, ...withoutEn } = valid
    expect(projectSchema.safeParse(withoutEn).success).toBe(false)
  })
  it('требует repoUrl для публичного проекта', () => {
    const { repoUrl, ...withoutRepo } = valid
    expect(projectSchema.safeParse(withoutRepo).success).toBe(false)
  })
  it('требует caseSlug для флагмана', () => {
    const { caseSlug, ...withoutCase } = valid
    expect(projectSchema.safeParse(withoutCase).success).toBe(false)
  })
})
