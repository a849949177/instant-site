import type { Template, Site } from '@/types'
import { tpl01Minimal } from './template-01-minimal'
import { tpl02Dark } from './template-02-dark'
import { tpl03DramaList } from './template-03-drama-list'
import { tpl04Story } from './template-04-story'
import { tpl05AppShow } from './template-05-app-show'
import { tpl06Neon } from './template-06-neon'
import { tpl07Classic } from './template-07-classic'
import { tpl08Vibrant } from './template-08-vibrant'
import { tpl09DarkMystery } from './template-09-dark-mystery'
import { tpl10Warm } from './template-10-warm'
import { tpl11Business } from './template-11-business'
import { tpl12Fluid } from './template-12-fluid'
import { tpl13Fitness } from './template-13-fitness'

export const TEMPLATES: Template[] = [
  tpl01Minimal,
  tpl02Dark,
  tpl03DramaList,
  tpl04Story,
  tpl05AppShow,
  tpl06Neon,
  tpl07Classic,
  tpl08Vibrant,
  tpl09DarkMystery,
  tpl10Warm,
  tpl11Business,
  tpl12Fluid,
  tpl13Fitness
]

export function getTemplate(id: string): Template | undefined {
  return TEMPLATES.find(t => t.id === id)
}

export function renderTemplate(site: Site): string {
  const tpl = getTemplate(site.templateId) || TEMPLATES[0]
  return tpl.render(site)
}
