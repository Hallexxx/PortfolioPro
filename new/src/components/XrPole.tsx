import { Link } from 'react-router-dom'
import { Reveal, SplitText } from './motion'
import { xrMedia } from '../data/structure'
import { useT } from '../i18n'
import './XrPole.css'

export default function XrPole({ id = 'xr' }: { id?: string }) {
  const t = useT()
  return (
    <section id={id} className="xr-pole" aria-labelledby={`${id}-title`}>
      <div className="xr-pole-head">
        <span className="xr-pole-label">{t.xr.label}</span>
        <h2 id={`${id}-title`}><SplitText text={t.xr.title} /><br /><em><SplitText text={t.xr.titleEm} delay={0.08} /></em></h2>
        <Reveal as="p" dir="up" delay={0.12}>{t.xr.text}</Reveal>
        <Reveal dir="up" delay={0.18}>
          <ul className="xr-pole-targets">{t.xr.targets.map(target => <li key={target}>{target}</li>)}</ul>
        </Reveal>
        <div className="xr-globe" aria-hidden="true"><i /><i /><i /><i /></div>
      </div>
      <ol className="xr-pole-list">
        {xrMedia.map((entry, index) => {
          const text = t.cases[entry.slug]
          return (
            <Reveal as="li" key={entry.slug} dir="up" delay={index * 0.07} amount={0.3}>
              <Link className="xr-app" to={`/projets/${entry.slug}`}>
                <span className="xr-app-num">{entry.num}</span>
                <span className="xr-app-main">
                  <span className="xr-app-kind">{text.kind}</span>
                  <h3>{entry.name}</h3>
                  <span className="xr-app-intro">{text.lead}</span>
                </span>
                <span className="xr-app-side">
                  <span className="xr-app-status">{text.status}</span>
                  <b className="link-next">{t.xr.cta}</b>
                </span>
              </Link>
            </Reveal>
          )
        })}
      </ol>
    </section>
  )
}
