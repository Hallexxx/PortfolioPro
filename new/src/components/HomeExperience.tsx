import { m, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PortfolioVisual from './PortfolioVisual'
import { Counter, Magnetic, Marquee, Parallax, Reveal, RotatingWord, SplitText } from './motion'
import XrPole from './XrPole'
import { caseMediaByProject, projectMedia } from '../data/structure'
import { marqueeStack } from '../data/cv'
import { useT } from '../i18n'
import './HomeExperience.css'

const featured = projectMedia.slice(0, 3)
const more = projectMedia.slice(3)

export default function HomeExperience() {
  const t = useT()
  const reduced = !!useReducedMotion()
  const fade = (delay: number) => (reduced ? {} : {
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <main className="portfolio-home" id="main">
      <section className="portfolio-hero" aria-labelledby="portfolio-title">
        <div className="portfolio-hero-copy">
          <m.p className="portfolio-eyebrow" {...fade(0.05)}>{t.home.eyebrow}</m.p>
          <m.p className="hero-greeting" {...fade(0.12)}>{t.home.greeting}</m.p>
          <h1 id="portfolio-title">
            {t.home.iAm} <em><span className="sr-only">{t.home.typed[0]}</span><RotatingWord words={t.home.typed} /></em>
          </h1>
          <m.p className="portfolio-hero-lead" {...fade(0.28)}>{t.home.lead}</m.p>
          <m.div className="portfolio-actions" {...fade(0.4)}>
            <Magnetic><Link className="button-primary link-out" to="/contact">{t.home.hire}</Link></Magnetic>
            <a className="button-text link-next" href="#realisations">{t.home.seeWork}</a>
          </m.div>
          <m.div className="hero-figures" {...fade(0.52)}>
            {t.home.figures.map(figure => (
              <div key={figure.label}>
                <strong><Counter value={figure.value} suffix={figure.suffix} /></strong>
                <span>{figure.label}</span>
              </div>
            ))}
          </m.div>
        </div>

        <div className="portfolio-hero-art">
          <div className="hero-art-backdrop" aria-hidden="true" />
          <m.div
            className="hero-photo-wrap"
            initial={reduced ? false : { opacity: 0, scale: 0.92, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-photo">
              <span className="hero-photo-clip">
                <img src="/portrait.webp" alt="Alexandre Perez" width={1333} height={2000} decoding="async" />
              </span>
            </div>
          </m.div>
        </div>

        <div className="portfolio-hero-bottom">
          <span>{t.home.base}</span>
          <a className="link-down" href="#realisations">{t.home.scroll}</a>
        </div>
      </section>

      <div className="home-marquee"><Marquee items={marqueeStack} speed={44} /></div>

      <section className="portfolio-intro" aria-label={t.home.approach.label}>
        <Reveal as="p" dir="left" amount={0.16}>
          {t.home.approach.quote} <em>{t.home.approach.quoteEm}</em>
        </Reveal>
        <Reveal as="div" dir="right" delay={0.08} amount={0.16}>
          <span>{t.home.approach.label}</span>
          <p>{t.home.approach.text}</p>
        </Reveal>
      </section>

      <section className="home-about" id="a-propos">
        <div className="home-about-head">
          <span>{t.home.about.label}</span>
          <h2><SplitText text={t.home.about.title} /><br /><em><SplitText text={t.home.about.titleEm} delay={0.08} /></em></h2>
          <p>{t.home.about.text} <a href="https://studioalexandreperez.fr/">Studio Alexandre Perez</a>.</p>
        </div>
        <div className="home-about-grid">
          {t.home.about.identity.map((item, index) => (
            <Reveal as="div" key={item.label} className="identity-row" dir={index % 2 ? 'right' : 'left'} delay={index * 0.04} amount={0.4}>
              <span>{item.label}</span>
              {item.href ? <a href={item.href}>{item.value}</a> : <strong>{item.value}</strong>}
            </Reveal>
          ))}
        </div>
        <div className="home-about-figures">
          {t.home.figures.map((figure, index) => (
            <Reveal as="div" key={figure.label} dir="up" delay={index * 0.07}>
              <strong><Counter value={figure.value} suffix={figure.suffix} /></strong>
              <b>{figure.label}</b>
              <p>{figure.detail}</p>
            </Reveal>
          ))}
        </div>
        <Reveal dir="up" delay={0.08}>
          <Magnetic><Link className="home-about-link link-out" to="/cv">{t.home.about.link}</Link></Magnetic>
        </Reveal>
      </section>

      <section id="realisations" className="portfolio-projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <span>{t.home.work.label}</span>
          <h2 id="projects-title"><SplitText text={t.home.work.title} /><br /><em><SplitText text={t.home.work.titleEm} delay={0.08} /></em></h2>
          <Reveal as="p" dir="up" delay={0.12}>{t.home.work.text}</Reveal>
        </div>
        {featured.map((media, index) => {
          const study = caseMediaByProject(media.id)
          const text = t.projects[media.id]
          return (
            <article id={media.id} className={`featured-project project-${media.accent}`} key={media.id}>
              <Reveal className="featured-project-copy" dir={index % 2 ? 'right' : 'left'} amount={0.16}>
                <span className="project-number">{text.field}</span>
                <h3>{text.name}<span>.</span></h3>
                <p className="project-description">{text.description}</p>
                <p className="project-contribution">{text.contribution}</p>
                <div className="project-detail-list">{text.details.map(detail => <span key={detail}>{detail}</span>)}</div>
                <div className="project-links">
                  {study && <Link className="link-next" to={`/projets/${study.slug}`}>{t.common.readCase}</Link>}
                  {media.link && <a className="link-out" href={media.link} target="_blank" rel="noopener noreferrer">{t.common.openProduct}</a>}
                </div>
              </Reveal>
              <Reveal className="featured-project-media" dir={index % 2 ? 'left' : 'right'} amount={0.16}>
                <Parallax distance={30}><PortfolioVisual media={media} name={text.name} /></Parallax>
              </Reveal>
            </article>
          )
        })}
      </section>

      <XrPole />

      <section className="portfolio-capabilities">
        <div className="capabilities-heading">
          <span>{t.home.capabilities.label}</span>
          <h2><SplitText text={t.home.capabilities.title} /><br /><SplitText text={t.home.capabilities.titleEm} delay={0.08} /></h2>
        </div>
        <div className="capabilities-list">
          {t.home.capabilities.items.map((item, index) => (
            <Reveal as="div" key={item.title} dir="right" delay={index * 0.07} amount={0.4}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
        <Link className="link-out" to="/cv">{t.home.capabilities.link}</Link>
      </section>

      <section className="portfolio-more">
        <div className="section-heading">
          <span>{t.home.more.label}</span>
          <h2><SplitText text={t.home.more.title} /><br /><em><SplitText text={t.home.more.titleEm} delay={0.08} /></em></h2>
        </div>
        <div className="more-grid">
          {more.map((media, index) => {
            const study = caseMediaByProject(media.id)
            const text = t.projects[media.id]
            return (
              <Reveal as="article" key={media.id} className={`more-project project-${media.accent}`} dir={index % 2 ? 'right' : 'left'} delay={index * 0.06} amount={0.15}>
                <PortfolioVisual media={media} name={text.name} compact />
                <div>
                  <span>{text.field}</span>
                  <h3>{text.name}</h3>
                  <p>{text.description}</p>
                  <Link className="link-out" to={study ? `/projets/${study.slug}` : `/projets#${media.id}`}>{t.common.seeProject}</Link>
                </div>
              </Reveal>
            )
          })}
        </div>
        <Link className="all-projects-link link-next" to="/projets">{t.common.allProjects}</Link>
      </section>

      <section className="portfolio-outro">
        <span>{t.home.outro.label}</span>
        <h2><SplitText text={t.home.outro.title} /><br /><em><SplitText text={t.home.outro.titleEm} delay={0.08} /></em></h2>
        <Reveal dir="up" delay={0.12}><p>{t.home.outro.text}</p></Reveal>
        <Magnetic><Link className="link-out" to="/contact">{t.home.outro.cta}</Link></Magnetic>
      </section>
    </main>
  )
}
