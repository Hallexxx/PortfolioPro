import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SplitText } from './motion'
import { ficheMedia } from '../data/fiches'
import type { FicheSlug } from '../fiches/index.ts'
import { useI18n } from '../i18n'
import './Feuillets.css'

const n = (index: number) => ({ '--n': index }) as CSSProperties
const Shot = ({ src, alt = '', wide }: { src: string; alt?: string; wide?: boolean }) => (
  <img src={`/atelier/${src}`} alt={alt} loading="lazy" decoding="async" width={wide ? 960 : 640} height={wide ? 520 : 1392} />
)

/** One gesture per app, borrowed from the app itself. */
const scenes: Partial<Record<FicheSlug, (lang: string, name: string) => ReactNode>> = {
  // A run, then its echoes a few steps behind.
  redite: (_, name) => (
    <div className="f-redite">
      <Shot src="projets/redite/atelier.webp" alt={name} wide />
      <div aria-hidden="true">
        {[0, 1, 2, 3].map(i => <svg key={i} viewBox="9 13 32 42" style={n(i)}><path d="M10 54V29a15 15 0 0 1 30 0v25h-7v-5h-8v5z" /><path d="M22 27h4v9h-4zm9 0h4v9h-4z" /></svg>)}
      </div>
    </div>
  ),
  // One phone sees the map, the other one the dark.
  'a-tatons': (lang, name) => (
    <div className="f-tatons">
      <Shot src={`affiches/a-tatons/${lang}/ecran-partie-explorateur.webp`} />
      <span><Shot src={`affiches/a-tatons/${lang}/ecran-partie-guide.webp`} alt={name} /></span>
    </div>
  ),
  // Three cards turned over one after the other.
  'mine-de-rien': (lang, name) => (
    <div className="f-mine">
      {[1, 2, 3].map((i, index) => <span key={i} style={n(index)}><Shot src={`affiches/mine-de-rien/${lang}/${i}.webp`} alt={index ? '' : name} /></span>)}
    </div>
  ),
  // Books slide onto the shelf behind the phone.
  marginalia: (lang, name) => (
    <div className="f-marginalia">
      <div aria-hidden="true">{Array.from({ length: 11 }, (_, i) => <i key={i} style={n(i)} />)}</div>
      <Shot src={`affiches/marginalia/${lang}/ecran-library.webp`} alt={name} />
    </div>
  ),
  // The pattern of a signal: two long pulses, then the phone shakes.
  sourdine: (lang, name) => (
    <div className="f-sourdine">
      <div aria-hidden="true">{[0, 1, 2].map(i => <i key={i} style={n(i)} />)}</div>
      <Shot src={`affiches/sourdine/${lang}/ecran-accueil.webp`} alt={name} />
      <Shot src={`affiches/sourdine/${lang}/ecran-equipe.webp`} />
    </div>
  ),
}

/** The new apps as full sheets, each one sliding over the previous. */
export default function Feuillets() {
  const { lang, dict } = useI18n()
  const { sheets, summaries } = dict.fiches
  return (
    <section className="feuillets" id="nouveaux" aria-labelledby="nouveaux-titre">
      <div className="feuillets-tete">
        <h2 id="nouveaux-titre"><SplitText text={sheets.title} /><br /><SplitText text={sheets.titleEm} delay={0.08} /></h2>
        <p>{sheets.text}</p>
      </div>
      <ul>
        {ficheMedia.filter(entry => !entry.pole).map(({ slug }) => {
          const text = summaries[slug]
          return (
            <li key={slug} className={`teinte-${slug}`}>
              <article>
                <div className="feuillet-texte">
                  <p>{text.kind}</p>
                  <h3>{text.name}</h3>
                  <p className="feuillet-phrase">{text.title}</p>
                  <p>{text.lead}</p>
                  <p className="feuillet-statut">{text.status}</p>
                  <Link to={`/projets/${slug}`} aria-label={`${text.name}, ${sheets.cta.toLowerCase()}`}>{sheets.cta}</Link>
                </div>
                {scenes[slug]?.(lang, text.name)}
              </article>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
