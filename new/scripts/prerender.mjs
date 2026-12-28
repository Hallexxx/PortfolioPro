// Ecrit une page HTML complete pour chaque adresse publique, plus 404.html et sitemap.xml.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

const { render, publicPaths, urlOf } = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href)
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const manifest = JSON.parse(readFileSync(join(dist, '.vite/manifest.json'), 'utf8'))

// La page d'accueil et la 404 sont dans le paquet principal ; les autres sont chargees a part.
const moduleFor = path => {
  if (path === '/projets') return 'src/pages/Projects.tsx'
  const slug = path.split('/')[2]
  if (slug && existsSync(join(root, 'src/fiches', slug))) return ['src/pages/Fiche.tsx', `src/fiches/${slug}/style.css`, `src/fiches/${slug}/fr.html?raw`]
  if (slug) return 'src/pages/CaseStudy.tsx'
  if (path === '/cv') return 'src/pages/CV.tsx'
  if (path === '/contact') return 'src/pages/Contact.tsx'
  return null
}

function chunksOf(key, seen = new Set()) {
  if (!key || seen.has(key)) return []
  seen.add(key)
  const chunk = manifest[key]
  if (!chunk) throw new Error(`Module absent du manifeste : ${key}`)
  return [chunk, ...(chunk.imports || []).flatMap(k => chunksOf(k, seen))]
}

const escape = value => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const setMeta = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`Balise absente du modele : ${pattern}`)
  return html.replace(pattern, (_, before, after) => before + escape(value) + after)
}

// Les pages sont rendues en francais. Si l'adresse ne correspond pas (404 servie ailleurs)
// ou si le visiteur lit une autre langue, on vide #root avant l'affichage : l'app le rend alors elle-meme.
// Meme detection que detectLang() dans src/i18n/index.tsx.
const guard = `<script>(function(r){var p=location.pathname.replace(/\\/+$/,'')||'/',l=null,d=r.dataset.route;try{l=localStorage.getItem('portfolio-lang')}catch(e){}if(!/^(fr|en|es|de|it|pt)$/.test(l||'')){l='en';var n=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language];for(var i=0;i<n.length;i++){var b=String(n[i]||'').toLowerCase().split('-')[0];if(/^(fr|en|es|de|it|pt)$/.test(b)){l=b;break}}}if((d!=='/404'&&d!==p)||l!=='fr'){r.textContent='';r.removeAttribute('data-route')}})(document.getElementById('root'))</script>`

function page(path, { html, meta }) {
  const seen = new Set()
  const chunks = [moduleFor(path)].flat().flatMap(key => chunksOf(key, seen))
  const head = [
    // Une feuille de style importee seule est elle-meme le fichier de son module.
    ...new Set(chunks.flatMap(chunk => [...(chunk.css || []), ...(chunk.file.endsWith('.css') ? [chunk.file] : [])])),
  ].filter(href => !template.includes(`/${href}`)).map(href => `<link rel="stylesheet" href="/${href}">`)
    .concat(chunks.map(chunk => chunk.file).filter(file => file.endsWith('.js') && !template.includes(`/${file}`)).map(file => `<link rel="modulepreload" href="/${file}">`))
    .join('')
  // Le portrait n'est affiche qu'en haut de l'accueil et du CV.
  let out = ['/', '/cv'].includes(path) ? template : template.replace(/\s*<link rel="preload" as="image" href="\/portrait\.webp"[^>]*>/, '')
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${escape(meta.title)}</title>`)
  for (const [pattern, value] of [
    [/(<meta name="description" content=")[^"]*(")/, meta.description],
    [/(<meta property="og:title" content=")[^"]*(")/, meta.title],
    [/(<meta property="og:description" content=")[^"]*(")/, meta.description],
    [/(<meta property="og:url" content=")[^"]*(")/, meta.canonical],
    [/(<link rel="canonical" href=")[^"]*(")/, meta.canonical],
    [/(<meta name="robots" content=")[^"]*(")/, meta.robots || 'index, follow'],
  ]) out = setMeta(out, pattern, value)
  return out
    .replace('</head>', `${head}</head>`)
    .replace('<div id="root"></div>', `<div id="root" data-route="${path}">${html}</div>${guard}`)
}

for (const path of [...publicPaths, '/404']) {
  const result = await render(path)
  if (!/<h1[\s>]/.test(result.html)) throw new Error(`Aucun titre h1 rendu pour ${path}`)
  if (path !== '/404' && result.meta.robots) throw new Error(`Page publique sans contenu : ${path}`)
  const file = path === '/' ? 'index.html' : path === '/404' ? '404.html' : `${path.slice(1)}/index.html`
  mkdirSync(dirname(join(dist, file)), { recursive: true })
  writeFileSync(join(dist, file), page(path, result))
}

const urls = publicPaths.map(path => `  <url><loc>${urlOf(path)}</loc></url>`).join('\n')
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)

rmSync(join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Pre-rendu : ${publicPaths.length} pages, 404.html et sitemap.xml.`)
