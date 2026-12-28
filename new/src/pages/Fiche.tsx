import { Suspense, lazy, useEffect, type CSSProperties, type MouseEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ficheMedia, type FicheMedia } from '../data/fiches'
import { resolveImage } from '../data/structure'
import { ficheFonts } from '../fiches/index.ts'
import { useI18n } from '../i18n'
import '../fiches/commun.css'
import './Fiche.css'

type Start = { default: (signal: AbortSignal) => void }

const pages = import.meta.glob<string>('../fiches/*/*.html', { query: '?raw', import: 'default' })
const styles = import.meta.glob('../fiches/*/style.css')
const scripts = import.meta.glob<Start>('../fiches/mouvement/{site,projets,regard}.js')

/** The page as the studio site writes it, brought to life once it is in the document. */
function Page({ html }: { html: string }) {
  const navigate = useNavigate()

  useEffect(() => {
    const stop = new AbortController()
    const root = document.documentElement
    root.classList.add('js')
    const names = [...(html.includes('data-regard') ? ['regard'] : []), 'projets', 'site']
    Promise.all(names.map(name => scripts[`../fiches/mouvement/${name}.js`]()))
      .then(modules => { if (!stop.signal.aborted) modules.forEach(module => module.default(stop.signal)) })
    return () => {
      stop.abort()
      root.classList.remove('js', 'vif')
    }
  }, [html])

  const follow = (event: MouseEvent) => {
    const href = (event.target as Element).closest('a')?.getAttribute('href')
    if (!href?.startsWith('/') || event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    navigate(href)
  }

  return <div className="fiche-page" onClick={follow} dangerouslySetInnerHTML={{ __html: html }} />
}

const contents = Object.fromEntries(Object.entries(pages).map(([path, load]) => [path, lazy(async () => {
  const [html] = await Promise.all([load(), styles[path.replace(/[^/]+$/, 'style.css')]()])
  return { default: () => <Page html={html} /> }
})]))

export default function Fiche({ media }: { media: FicheMedia }) {
  const { lang, dict } = useI18n()
  const { slug } = media
  const { made, madeText, next, making, summaries } = dict.fiches
  const Content = contents[`../fiches/${slug}/${lang}.html`]
  const index = ficheMedia.indexOf(media)
  const others = [1, 2, 3].map(step => ficheMedia[(index + step) % ficheMedia.length])

  return (
    <main className={`fiche pj pj-${slug}`} id="main">
      <link rel="stylesheet" href={ficheFonts[slug]} />
      <Suspense fallback={<div className="page-loading">{dict.common.loading}</div>}><Content /></Suspense>

      <section className="fabrique">
        <div className="fabrique-texte">
          <h2>{made}</h2>
          <p>{madeText}</p>
          <h3>{making[slug].title}</h3>
          <p>{making[slug].text}</p>
        </div>
        {/* The app taken apart: one sheet per layer, spreading as the page scrolls. */}
        <ul className="couches">
          {media.stack.map((tech, layer) => <li key={tech} style={{ '--n': layer } as CSSProperties}><span>{tech}</span></li>)}
        </ul>
      </section>

      <nav className="fiche-suite" aria-label={next}>
        <h2>{next}</h2>
        <div>
          {others.map(other => (
            <Link key={other.slug} to={`/projets/${other.slug}`} className={`teinte-${other.slug}`}>
              <img src={resolveImage(other.image, lang)} alt="" loading="lazy" decoding="async" />
              <strong>{summaries[other.slug].name}</strong>
              <span>{summaries[other.slug].kind}</span>
            </Link>
          ))}
        </div>
      </nav>
    </main>
  )
}
