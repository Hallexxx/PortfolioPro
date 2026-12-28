import { Link } from 'react-router-dom'
import { Reveal, SplitText } from './motion'
import { ficheMedia } from '../data/fiches'
import type { XrSlug } from '../data/structure'
import type { FicheSlug } from '../fiches/index.ts'
import { useT } from '../i18n'
import './XrPole.css'

const entries: { slug: FicheSlug | XrSlug; image?: string }[] = [
  ...ficheMedia.filter(entry => entry.pole),
  { slug: 'atlas', image: '/cases/atlas-explorer.webp' },
  { slug: 'agora' },
]

export default function XrPole({ id = 'xr' }: { id?: string }) {
  const t = useT()
  return (
    <section id={id} className="xr-pole" aria-labelledby={`${id}-title`}>
      <div className="xr-pole-head">
        <h2 id={`${id}-title`}><SplitText text={t.xr.title} /><br /><em><SplitText text={t.xr.titleEm} delay={0.08} /></em></h2>
        <Reveal as="p" dir="up" delay={0.12}>{t.xr.text}</Reveal>
        <Reveal dir="up" delay={0.18}>
          <ul className="xr-pole-targets">{t.xr.targets.map(target => <li key={target}>{target}</li>)}</ul>
        </Reveal>
        <div className="xr-globe" aria-hidden="true"><i /><i /><i /><i /></div>
      </div>
      <ol className="xr-pole-list">
        {entries.map(({ slug, image }, index) => {
          const text = slug === 'atlas' || slug === 'agora' ? { name: slug === 'atlas' ? 'Atlas' : 'Agora', ...t.cases[slug] } : t.fiches.summaries[slug]
          return (
            <Reveal as="li" key={slug} dir="up" delay={index * 0.07} amount={0.3}>
              <Link className="xr-app" to={`/projets/${slug}`}>
                <span className="xr-app-main">
                  <span className="xr-app-kind">{text.kind}</span>
                  <h3>{text.name}</h3>
                  <span className="xr-app-intro">{text.lead}</span>
                </span>
                <span className="xr-app-side">
                  {image && <span className="xr-visor"><img src={image} alt="" loading="lazy" decoding="async" /></span>}
                  <span className="xr-app-status">{text.status}</span>
                  <b>{t.xr.cta}</b>
                </span>
              </Link>
            </Reveal>
          )
        })}
      </ol>
    </section>
  )
}
