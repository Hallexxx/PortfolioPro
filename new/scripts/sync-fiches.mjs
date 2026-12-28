// Reprend du site du studio (../Studio-Alexandre-Perez) les fiches qui ont leur propre mise en scene :
// le contenu de chaque page dans les six langues, ses styles, ses animations et ses images.
// Usage : npm run sync:fiches (STUDIO_DIR pour un autre dossier). Ne rien modifier a la main dans src/fiches/ ni public/atelier/.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import postcss from 'postcss'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const studio = join(process.env.STUDIO_DIR || join(root, '../../Studio-Alexandre-Perez'), 'dist')
const out = join(root, 'src/fiches')
const media = join(root, 'public/atelier')
const slugs = ['marginalia', 'redite', 'mine-de-rien', 'a-tatons', 'sourdine', 'sellerine', 'demontoir', 'praetor', 'nidovya-vr']
const langs = ['fr', 'en', 'es', 'de', 'it', 'pt']

if (!existsSync(studio)) throw new Error(`Site du studio introuvable : ${studio}`)
rmSync(out, { recursive: true, force: true })
rmSync(media, { recursive: true, force: true })
mkdirSync(join(out, 'mouvement'), { recursive: true })

const read = path => readFileSync(join(studio, path), 'utf8')
const used = new Set()
// /projets/ est deja une adresse du portfolio : les fichiers repris vivent sous /atelier/.
const move = text => text
  .replace(/\/(projets|affiches|assets)\/([\w./-]+\.(?:webp|png|svg|mp4|jpg))/g, (_, folder, file) => {
    used.add(`${folder}/${file}`)
    return `/atelier/${folder}/${file}`
  })
  .replaceAll('section-heading', 'vues-tete') // deja pris par l'accueil du portfolio

const decode = text => text.replace(/<[^>]+>/g, '').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&').trim()
const texts = Object.fromEntries(langs.map(lang => [lang, {}]))
const classes = new Set(['is-hscroll', 'motion-pending', 'split-pending', 'split-settle', 'split-word', 'is-visible', 'js', 'tourne', 'sans-3d', 'hscroll-progress'])
const fonts = {}

for (const slug of slugs) {
  mkdirSync(join(out, slug), { recursive: true })
  for (const lang of langs) {
    const page = read(`${lang === 'fr' ? '' : `${lang}/`}apps/${slug}.html`)
    const start = page.indexOf('>', page.indexOf('<main')) + 1
    let html = page.slice(start, page.indexOf('<section class="next-project"', start)).trim()
    for (const [, names] of html.matchAll(/class="([^"]*)"/g)) names.split(/\s+/).forEach(name => classes.add(name))
    const pick = pattern => {
      const found = html.match(pattern)
      if (!found) throw new Error(`${slug} (${lang}) : ${pattern} introuvable`)
      return decode(found[1])
    }
    texts[lang][slug] = {
      name: pick(/class="identite">.*?<strong>(.*?)<\/strong>/s),
      kind: pick(/class="identite">.*?<\/strong>(.*?)<\/span>/s),
      title: pick(/<h1[^>]*>(.*?)<\/h1>/s),
      lead: pick(/class="chapo">(.*?)<\/p>/s),
      status: pick(/class="statut">(.*?)<\/span>/s),
    }
    html = html
      .replace(/href="(?:\/\w\w)?\/index\.html[^"]*"/g, 'href="/projets"')
      .replace(/href="(?:\/\w\w)?\/contact\.html"/g, 'href="/contact"')
    writeFileSync(join(out, slug, `${lang}.html`), `${move(html)}\n`)
    if (lang === 'fr') fonts[slug] = decode(page.match(/<link href="(https:\/\/fonts\.googleapis\.com[^"]+)" rel="stylesheet"><link rel="stylesheet" href="\/projets\/projets\.css">/)[1])
  }
}

// Des feuilles communes du studio, seules les regles des classes presentes dans les fiches sont gardees, sous .fiche.
const shared = postcss.root()
for (const file of ['motion', 'affiches', 'xr']) {
  const css = postcss.parse(read(`${file}.css`))
  css.walkComments(node => { node.remove() })
  css.walkRules(rule => {
    if (rule.parent.type === 'atrule' && /keyframes/.test(rule.parent.name)) return
    const kept = rule.selectors.filter(selector => {
      const names = [...selector.matchAll(/\.([a-zA-Z][\w-]*)/g)].map(match => match[1])
      return !/\.pj|next-project|theme-/.test(selector) && (names.length ? names.every(name => classes.has(name)) : /data-/.test(selector))
    })
    if (kept.length) rule.selectors = kept.map(selector => selector.startsWith('html:not(.js) ') ? selector.replace('html:not(.js) ', 'html:not(.js) :where(.fiche) ') : `:where(.fiche) ${selector}`)
    else rule.remove()
  })
  css.walkAtRules(rule => { if (rule.name === 'view-transition') rule.remove() })
  css.walkAtRules(rule => { if (rule.nodes?.every(node => node.type === 'atrule' && !node.nodes?.length)) rule.remove() })
  css.walkAtRules(rule => { if (rule.nodes && !rule.nodes.length) rule.remove() })
  shared.append(css.nodes)
}
const body = shared.toString()
shared.walkAtRules(/keyframes/, rule => { if (!new RegExp(`animation[^;]*\\b${rule.params}\\b`).test(body)) rule.remove() })
writeFileSync(join(out, 'commun.css'), `${move(shared.toString())}\n${move(read('projets/projets.css'))}\n`)
// Les styles d'une fiche restent charges quand on passe a une autre : chacun ne vise que sa page.
for (const slug of slugs) {
  const css = postcss.parse(read(`projets/${slug}.css`))
  css.walkRules(rule => {
    if (rule.parent.type === 'atrule' && /keyframes/.test(rule.parent.name)) return
    rule.selectors = rule.selectors.map(selector => {
      // Le contenu repris est dans .fiche-page, entre la page et ses sections.
      if (selector.includes(`.pj-${slug}`)) return selector.replace(`.pj-${slug}>`, `.pj-${slug}>.fiche-page>`)
      if (/\.pj(?![\w-])/.test(selector)) return selector.replace(/\.pj(?![\w-])/, `.pj:where(.pj-${slug})`)
      return selector.replace(/^((?:html\S*|\.js|\.vif)\s+)?/, (_, state = '') => `${state}:where(.pj-${slug}) `)
    })
  })
  writeFileSync(join(out, slug, 'style.css'), `${move(css.toString())}\n`)
}

// Les scripts du studio s'executent une fois par page chargee. Ici on change de page sans recharger :
// chacun devient une fonction, et ses ecouteurs de fenetre s'arretent avec le signal recu.
const code = text => move(text)
  .replaceAll("'.site-header'", "'.portfolio-nav'")
  .replaceAll('window.addEventListener(', 'addEventListener(')
  .replace("import('/projets/etabli.js')", "import('./etabli.js')")
const wrap = text => `export default function start(signal) {
const addEventListener = (type, listener, options) => window.addEventListener(type, listener, { ...options, signal });
${text}
}
`
const site = read('site.js')
const from = site.indexOf('// Titres découpés')
const to = site.indexOf('// Formulaire de contact')
if (from < 0 || to < 0) throw new Error('Reperes introuvables dans site.js')
writeFileSync(join(out, 'mouvement/site.js'), wrap(`const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\n${code(site.slice(from, to))}`))
for (const file of ['projets', 'regard']) writeFileSync(join(out, `mouvement/${file}.js`), wrap(code(read(`projets/${file}.js`))))
writeFileSync(join(out, 'mouvement/etabli.js'), code(read('projets/etabli.js')))
cpSync(join(studio, 'projets/three.min.js'), join(out, 'mouvement/three.min.js'))

// Sellerine compose l'adresse de ses panoramas dans le script.
for (const file of readdirSync(join(studio, 'projets/sellerine'))) if (file.startsWith('pano-')) used.add(`projets/sellerine/${file}`)
for (const file of used) cpSync(join(studio, file), join(media, file))

for (const lang of langs) writeFileSync(join(out, `${lang}.ts`), `import type { FicheSummary } from './index.ts'\n\nexport default ${JSON.stringify(texts[lang], null, 2)} satisfies Record<string, FicheSummary>\n`)
writeFileSync(join(out, 'index.ts'), `/** Genere par scripts/sync-fiches.mjs. */
export const ficheSlugs = ${JSON.stringify(slugs)} as const
export type FicheSlug = (typeof ficheSlugs)[number]
export type FicheSummary = { name: string; kind: string; title: string; lead: string; status: string }
/** Polices de chaque application. */
export const ficheFonts: Record<FicheSlug, string> = ${JSON.stringify(fonts, null, 2)}
`)
console.log(`${slugs.length} fiches en ${langs.length} langues, ${used.size} fichiers.`)
