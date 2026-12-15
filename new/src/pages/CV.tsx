import { m, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { contact, marqueeStack, skillGroups, timeline } from '../data/cv'
import { caseMedia } from '../data/structure'
import { Counter, Magnetic, Marquee, Reveal, SplitText } from '../components/motion'
import { useT } from '../i18n'
import './PortfolioPages.css'
import './CV.css'

const experience = timeline.filter(item => item.kind === 'experience')
const education = timeline.filter(item => item.kind === 'education')
const projects = timeline.filter(item => item.kind === 'project')

export default function CV() {
  const t = useT()
  const reduced = !!useReducedMotion()
  const fade = (delay: number) => (reduced ? {} : {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <main className="portfolio-page cv-page" id="main">
      <header className="cv-top">
        <div>
          <m.p className="cv-role" {...fade(0.05)}>{t.cvPage.role}</m.p>
          <h1><SplitText text={t.cvPage.title} /><br /><em><SplitText text={t.cvPage.titleEm} delay={0.1} /></em></h1>
          <m.p {...fade(0.26)}>{t.cvPage.lead}</m.p>
          <m.div className="cv-top-actions" {...fade(0.38)}>
            <Magnetic><a className="cv-download link-down" href={contact.cv} download>{t.cvPage.download}</a></Magnetic>
            <Link className="cv-secondary link-out" to="/contact">{t.cvPage.contact}</Link>
          </m.div>
        </div>
        <m.div
          className="cv-portrait"
          initial={reduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="cv-portrait-ring" aria-hidden="true" />
          <span className="cv-portrait-ring" aria-hidden="true" />
          {t.cvPage.tags.map(tag => <span className="cv-portrait-tag" key={tag}>{tag}</span>)}
          <div className="cv-portrait-frame">
            <img src="/portrait.webp" alt="Alexandre Perez" width={1333} height={2000} decoding="async" />
          </div>
        </m.div>
      </header>

      <section className="cv-figures">
        {t.cvPage.figures.map(card => (
          <div key={card.label}>
            <strong>{/^\d{1,2}$/.test(card.value) ? <Counter value={Number(card.value)} /> : card.value}</strong>
            <b>{card.label}</b>
            <p>{card.detail}</p>
          </div>
        ))}
        <div>
          <strong><Counter value={caseMedia.filter(entry => !entry.pole).length} /></strong>
          <b>{t.cvPage.casesLabel}</b>
          <p>{t.cvPage.casesDetail}</p>
        </div>
      </section>

      <section className="cv-abilities" id="competences">
        <div className="cv-head">
          <div>
            <span>{t.cvPage.skills.label}</span>
            <h2><SplitText text={t.cvPage.skills.title} /><br /><em><SplitText text={t.cvPage.skills.titleEm} delay={0.08} /></em></h2>
          </div>
          <p>{t.cvPage.skills.text}</p>
        </div>
        <div className="cv-ability-groups">
          {skillGroups.map((group, index) => {
            const label = t.cvPage.skills.groups.find(item => item.key === group.key)
            return (
              <Reveal as="div" key={group.key} className="cv-group" dir={index % 2 ? 'right' : 'left'} amount={0.2}>
                <h3>{label?.title}<i>{String(index + 1).padStart(2, '0')}</i></h3>
                <p>{label?.text}</p>
                <div className="cv-group-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="cv-stack">
        <div className="cv-stack-head">
          <span>{t.cvPage.stack.label}</span>
          <h2>{t.cvPage.stack.title}</h2>
        </div>
        <Marquee items={marqueeStack} speed={38} />
      </section>

      <section className="cv-path">
        <div className="cv-head">
          <div>
            <span>{t.cvPage.experience.label}</span>
            <h2><SplitText text={t.cvPage.experience.title} /><br /><SplitText text={t.cvPage.experience.titleEm} delay={0.08} /></h2>
          </div>
          <p>{t.cvPage.experience.text}</p>
        </div>
        <div className="cv-path-list">
          {experience.map((item, index) => {
            const text = t.cvPage.timeline[item.id]
            return (
              <Reveal as="article" key={item.id} className="cv-path-item" dir="up" delay={index * 0.05} amount={0.2}>
                <div className="cv-path-date">{item.period}</div>
                <div>
                  <span className="cv-path-org">{item.organization}, {item.location}</span>
                  <h3>{text.title}</h3>
                  <ul>{text.lines.map(line => <li key={line}>{line}</li>)}</ul>
                  <div className="cv-path-tech">{item.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="cv-school">
        <div className="cv-head">
          <div>
            <span>{t.cvPage.education.label}</span>
            <h2><SplitText text={t.cvPage.education.title} /><br /><em><SplitText text={t.cvPage.education.titleEm} delay={0.08} /></em></h2>
          </div>
          <p>{t.cvPage.education.text}</p>
        </div>
        <div className="cv-school-list">
          {education.map((item, index) => {
            const text = t.cvPage.timeline[item.id]
            return (
              <Reveal as="article" key={item.id} className="cv-school-item" dir={index % 2 ? 'right' : 'left'} delay={index * 0.05} amount={0.3}>
                <span>{item.period}</span>
                <div>
                  <h3>{text.title}</h3>
                  <p>{item.organization}, {item.location}</p>
                  <ul>{text.lines.map(line => <li key={line}>{line}</li>)}</ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="cv-projects">
        <div className="cv-head">
          <div>
            <span>{t.cvPage.projects.label}</span>
            <h2><SplitText text={t.cvPage.projects.title} /><br /><em><SplitText text={t.cvPage.projects.titleEm} delay={0.08} /></em></h2>
          </div>
          <p>{t.cvPage.projects.text}</p>
        </div>
        <div className="cv-projects-grid">
          {projects.map((item, index) => {
            const text = t.cvPage.timeline[item.id]
            return (
              <Reveal as="div" key={item.id} className="cv-project" dir={index % 2 ? 'right' : 'left'} delay={index * 0.05} amount={0.2}>
                <span>{item.period}, {item.organization}</span>
                <h3>{text.title}</h3>
                <ul>{text.lines.map(line => <li key={line}>{line}</li>)}</ul>
                <div className="cv-project-tech">{item.technologies.slice(0, 6).map(tech => <span key={tech}>{tech}</span>)}</div>
                {item.caseSlug && <Link className="link-next" to={`/projets/${item.caseSlug}`}>{t.common.readCase}</Link>}
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="cv-cta">
        <div>
          <span>{t.cvPage.outro.label}</span>
          <h2>{t.cvPage.outro.title}</h2>
          <p>{t.cvPage.outro.text}</p>
        </div>
        <div className="cv-cta-links">
          <Link className="link-next" to="/projets">{t.cvPage.outro.projects}</Link>
          <a className="link-down" href={contact.cv} download>{t.cvPage.outro.download}</a>
          <a className="link-out" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </section>
    </main>
  )
}
