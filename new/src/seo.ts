import { ficheBySlug, ficheMedia } from './data/fiches'
import { caseMedia, caseMediaBySlug } from './data/structure'
import type { Dictionary } from './i18n/types'

export const SITE = 'https://alexportfolio.fr'

/** Every public address, in the order of the sitemap. */
export const publicPaths = ['/', '/projets', ...[...caseMedia, ...ficheMedia].map(entry => `/projets/${entry.slug}`), '/cv', '/contact']

/** Netlify serves each page from <page>/index.html and redirects /page to /page/: the slash form is the real address. */
export const urlOf = (path: string) => SITE + (path === '/' ? '/' : `${path}/`)

export type PageMeta = { title: string; description: string; canonical: string; robots?: string }

const NAME = 'Alexandre Perez'

/** Title, description and canonical address of a page. Unknown addresses get the "not found" page. */
export function pageMeta(pathname: string, dict: Dictionary): PageMeta {
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = (title: string, description: string) => ({ title, description, canonical: urlOf(path) })
  if (path === '/') return page(dict.meta.title, dict.meta.description)
  if (path === '/projets') return page(`${dict.nav.projects} | ${NAME}`, dict.projectsPage.lead)
  if (path === '/cv') return page(`CV | ${NAME}`, dict.cvPage.lead)
  if (path === '/contact') return page(`${dict.nav.contact} | ${NAME}`, dict.contactPage.lead)
  const slug = path.startsWith('/projets/') ? path.slice('/projets/'.length) : ''
  const fiche = ficheBySlug(slug)
  if (fiche) {
    const text = dict.fiches.summaries[fiche.slug]
    return page(`${text.name}, ${text.kind} | ${NAME}`, text.lead)
  }
  const media = caseMediaBySlug(slug)
  if (media) return page(`${media.name}, ${dict.cases[media.slug].kind} | ${NAME}`, dict.cases[media.slug].lead)
  return { title: `${dict.notFound.title} | ${NAME}`, description: dict.notFound.text, canonical: `${SITE}/404`, robots: 'noindex' }
}
