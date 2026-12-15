import { useEffect } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import PortfolioVisual from '../components/PortfolioVisual'
import XrPole from '../components/XrPole'
import { Magnetic, Marquee, Parallax, Reveal, SplitText } from '../components/motion'
import { caseMedia, caseMediaByProject, projectMedia } from '../data/structure'
import { useT } from '../i18n'
import './PortfolioPages.css'

const concepts = caseMedia.filter(entry => !entry.portfolioId && !entry.pole)

export default function Projects() {
  const location = useLocation()
  const reduced = !!useReducedMotion()
  const t = useT()

  useEffect(() => {
    if (!location.hash) return
    const id = decodeURIComponent(location.hash.slice(1))
    const timeout = window.setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' }),
      100,
    )
    return () => window.clearTimeout(timeout)
  }, [location.hash, reduced])

  return (
    <main className="portfolio-page projects-page" id="main">
      <header className="page-hero">
        <span className="page-index">{t.projectsPage.index}</span>
        <h1><SplitText text={t.projectsPage.title} /><br /><em><SplitText text={t.projectsPage.titleEm} delay={0.1} /></em></h1>
        <Reveal as="p" dir="up" delay={0.16}>{t.projectsPage.lead}</Reveal>
        <Reveal dir="up" delay={0.24}>
          <div className="project-jump">
            {projectMedia.map((media, index) => (
              <a key={media.id} href={`#${media.id}`}>{String(index + 1).padStart(2, '0')} {t.projects[media.id].name}</a>
            ))}
            <a href="#xr">XR {t.xr.title}</a>
          </div>
        </Reveal>
      </header>

      <div className="projects-marquee">
        <Marquee items={['Web', 'Mobile', 'React', 'React Native', 'Node.js', 'TypeScript', 'Design produit', 'API']} speed={46} />
      </div>

      {projectMedia.map((media, index) => {
        const study = caseMediaByProject(media.id)
        const text = t.projects[media.id]
        return (
          <section id={media.id} key={media.id} className={`project-dossier project-${media.accent}`}>
            <Reveal className="dossier-copy" dir={index % 2 ? 'right' : 'left'} amount={0.15}>
              <span className="page-index">{String(index + 1).padStart(2, '0')} / {text.field}</span>
              <h2>{text.name}<span>.</span></h2>
              <p className="dossier-lead">{text.description}</p>
              <div className="dossier-block">
                <h3>{t.projectsPage.myWork}</h3>
                <p>{text.contribution}</p>
              </div>
              <div className="dossier-block">
                <h3>{t.projectsPage.features}</h3>
                <ul>{text.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
              </div>
              <div className="dossier-stack">{media.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
              <div className="dossier-links">
                {study && (
                  <Magnetic>
                    <Link className="dossier-cta link-next" to={`/projets/${study.slug}`}>{t.common.readCase}</Link>
                  </Magnetic>
                )}
                {media.link && <a className="link-out" href={media.link} target="_blank" rel="noopener noreferrer">{t.common.openProduct}</a>}
              </div>
            </Reveal>
            <Reveal className="dossier-media" dir={index % 2 ? 'left' : 'right'} amount={0.15}>
              <Parallax distance={24}>
                <PortfolioVisual media={media} name={text.name} />
              </Parallax>
            </Reveal>
          </section>
        )
      })}

      <XrPole />

      {concepts.length > 0 && (
        <section className="projects-concepts">
          <div className="page-section-head">
            <span>{t.projectsPage.concepts.label}</span>
            <SplitText as="h2" text={t.projectsPage.concepts.title} />
            <p>{t.projectsPage.concepts.text}</p>
          </div>
          <div className="concept-grid">
            {concepts.map((entry, index) => {
              const text = t.cases[entry.slug]
              return (
                <Reveal as="div" key={entry.slug} dir="up" delay={index * 0.07}>
                  <Link className={`concept-card concept-${entry.accent}`} to={`/projets/${entry.slug}`}>
                    <span>{text.kind}</span>
                    <h3>{entry.name}</h3>
                    <p>{text.intro}</p>
                    <b className="link-next">{t.projectsPage.concepts.cta}</b>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </section>
      )}

      <section className="page-last-cta">
        <span>{t.projectsPage.cta.label}</span>
        <h2>{t.projectsPage.cta.title}</h2>
        <Magnetic><Link className="link-out" to="/contact">{t.projectsPage.cta.button}</Link></Magnetic>
      </section>
    </main>
  )
}
