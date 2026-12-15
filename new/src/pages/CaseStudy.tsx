import { useEffect } from 'react'
import { m, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'
import { caseMedia, caseMediaBySlug, resolveImage, type CaseMedia } from '../data/structure'
import type { CaseText } from '../i18n/types'
import { Magnetic, Parallax, PinnedRow, Reveal, ScrollRow, SplitText } from '../components/motion'
import { useI18n } from '../i18n'
import './CaseStudy.css'

const Phone = ({ src, alt }: { src: string; alt: string }) => (
  <div className="dev-phone"><img src={src} alt={alt} loading="lazy" decoding="async" width={736} height={1594} /></div>
)

const Laptop = ({ src, alt, url }: { src: string; alt: string; url?: string }) => (
  <div className="dev-laptop">
    <div className="dev-laptop-bar" aria-hidden="true"><i /><i /><i /><b>{url}</b></div>
    <img src={src} alt={alt} loading="lazy" decoding="async" width={1440} height={900} />
    <div className="dev-laptop-foot" aria-hidden="true" />
  </div>
)

type Entry = { media: CaseMedia; text: CaseText; lang: string }

function HeroVisual({ media, text, lang }: Entry) {
  const { desktop, desktop2, phone, phone2 } = media.hero
  const pick = (src?: string) => (src ? resolveImage(src, lang) : undefined)
  const deskSrc = pick(desktop)
  const phoneSrc = pick(phone)
  const reduced = useReducedMotion()

  if (deskSrc && phoneSrc) {
    return (
      <div className="case-hero-mix">
        <Laptop src={deskSrc} alt={`${media.name} ${text.imageLabel}`} url={media.links[0]?.replace(/^https?:\/\//, '').replace(/\/$/, '')} />
        <m.div
          className="case-hero-mix-phone"
          initial={reduced ? false : { opacity: 0, y: 40, rotate: 8 }}
          animate={{ opacity: 1, y: 0, rotate: 5 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Phone src={phoneSrc} alt={`${media.name} ${text.imageLabel}`} />
        </m.div>
        {text.chip && <span className="case-chip">{text.chip}</span>}
      </div>
    )
  }

  if (deskSrc) {
    return (
      <div className="case-hero-desk-duo">
        <Laptop src={deskSrc} alt={text.imageLabel} />
        {desktop2 && (
          <div className="dev-laptop">
            <div className="dev-laptop-bar" aria-hidden="true"><i /><i /><i /></div>
            <img src={pick(desktop2)} alt="" loading="lazy" decoding="async" width={1440} height={900} />
          </div>
        )}
      </div>
    )
  }

  if (phoneSrc) {
    return (
      <div className="case-hero-duo">
        <m.div
          className="case-hero-duo-front"
          initial={reduced ? false : { opacity: 0, y: 50, rotate: -14 }}
          animate={{ opacity: 1, y: 0, rotate: -5 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <Phone src={phoneSrc} alt={text.imageLabel} />
        </m.div>
        {phone2 && (
          <m.div
            className="case-hero-duo-back"
            initial={reduced ? false : { opacity: 0, y: 50, rotate: 16 }}
            animate={{ opacity: 0.92, y: 0, rotate: 6 }}
            transition={{ duration: 0.9, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <Phone src={pick(phone2)!} alt="" />
          </m.div>
        )}
      </div>
    )
  }

  return (
    <div className="case-concept" aria-hidden="true">
      <span /><span /><span />
      <b>{media.name[0]}</b>
    </div>
  )
}

function Gallery({ media, text, lang }: Entry) {
  const { dict } = useI18n()
  if (!media.shots.length) return null
  const flat = media.galleryKind === 'flat'
  const label = `${media.name}, ${dict.casePage.galleryLabel}`
  const head = (
    <div className="case-head">
      <div>
        <span className="case-index">{dict.casePage.galleryLabel}</span>
        <SplitText as="h2" text={dict.casePage.galleryTitle} />
      </div>
      <p>{text.imageLabel}</p>
    </div>
  )
  const shots = media.shots.map((shot, index) => {
    const src = resolveImage(shot, lang)
    const caption = text.shotCaptions[index] ?? ''
    const alt = `${media.name}, ${caption.toLowerCase()}`
    return (
      <Reveal as="div" key={shot} dir={index % 2 ? 'right' : 'left'} delay={index * 0.04} amount={0.25}>
        <figure>
          {flat
            ? <img src={src} alt={alt} loading="lazy" decoding="async" width={1440} height={900} />
            : media.galleryKind === 'store'
              ? <img className="store-shot" src={src} alt={alt} loading="lazy" decoding="async" width={720} height={1565} />
              : <Phone src={src} alt={alt} />}
          <figcaption>{caption}</figcaption>
        </figure>
      </Reveal>
    )
  })

  // Five phone captures or more: the section pins and the row slides while the page scrolls.
  if (!flat && media.shots.length > 4) {
    return (
      <PinnedRow id="captures" className="case-gallery" head={head} rowClassName="case-gallery-track" label={label}>
        {shots}
      </PinnedRow>
    )
  }

  return (
    <section className="case-gallery" id="captures">
      {head}
      <ScrollRow className={`case-gallery-track ${flat ? 'flat' : ''}`} label={label}>
        {shots}
      </ScrollRow>
    </section>
  )
}

function Deepdive({ media, text, lang }: Entry) {
  const deep = text.deepdive
  const shape = media.deepdive
  if (!deep || !shape) return null
  const image = (index: number) => {
    const src = shape.cards[index]
    return src ? resolveImage(src, lang) : undefined
  }

  return (
    <section className="case-deep">
      <div className="case-head">
        <div>
          <span className="case-index">{deep.index}</span>
          <h2><SplitText text={deep.title} /><br /><em className="case-em"><SplitText text={deep.titleEm} delay={0.1} /></em></h2>
        </div>
        <p>{deep.text}</p>
      </div>

      {shape.stage && (
        <Reveal dir="up" amount={0.05} className="case-stage">
          <Laptop src={resolveImage(shape.stage, lang)} alt={deep.stageAlt || ''} url={deep.stageUrl} />
        </Reveal>
      )}

      {shape.layout === 'phone' && (
        <div className="case-spotlights">
          {deep.cards.map((card, index) => {
            const src = image(index)
            return (
              <Reveal as="article" key={card.title} className="case-spotlight" dir={index === 1 ? 'up' : index ? 'right' : 'left'} delay={index * 0.07}>
                <div>
                  <span>{card.tag}</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
                {src && <Phone src={src} alt={card.alt || ''} />}
              </Reveal>
            )
          })}
        </div>
      )}

      {shape.layout === 'web' && deep.cards.length > 0 && (
        <div className="case-webstories">
          {deep.cards.map((card, index) => {
            const src = image(index)
            return (
              <article className="case-webstory" key={card.title}>
                <Reveal dir={index % 2 ? 'right' : 'left'}>
                  <div>
                    <span>{card.tag}</span>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </div>
                </Reveal>
                <Reveal dir={index % 2 ? 'left' : 'right'} delay={0.08} amount={0.05}>
                  <Parallax distance={22}>
                    {src && <Laptop src={src} alt={card.alt || ''} url={card.url} />}
                  </Parallax>
                </Reveal>
              </article>
            )
          })}
        </div>
      )}

      {shape.layout === 'grid' && (
        <div className={`case-grid4 ${deep.cards.length === 3 ? 'three' : ''}`}>
          {deep.cards.map((card, index) => (
            <Reveal as="article" key={card.title} dir={index % 2 ? 'right' : 'left'} delay={index * 0.05}>
              <span>{card.tag}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              {card.small && <small>{card.small}</small>}
            </Reveal>
          ))}
        </div>
      )}

      {deep.ribbon && shape.ribbon && (
        <Reveal dir="up" className="case-ribbon">
          <div>
            <span>{deep.ribbon.tag}</span>
            <h3>{deep.ribbon.title}</h3>
            <p>{deep.ribbon.text}</p>
          </div>
          <div className="case-ribbon-shots">
            {shape.ribbon.map((src, index) => (
              <Phone key={src} src={resolveImage(src, lang)} alt={deep.ribbon?.alts[index] || ''} />
            ))}
          </div>
        </Reveal>
      )}

      {deep.note && (
        <Reveal dir="up" className="case-note">
          <strong>{deep.note.title}</strong>
          <p>{deep.note.text}</p>
        </Reveal>
      )}
    </section>
  )
}

export default function CaseStudyPage() {
  const { slug = '' } = useParams()
  const { lang, dict } = useI18n()
  const media = caseMediaBySlug(slug)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const watermarkRaw = useTransform(scrollYProgress, [0, 0.25], [0, -160])
  const watermarkX = useSpring(watermarkRaw, { stiffness: 60, damping: 24 })

  useEffect(() => {
    window.scrollTo(0, 0)
    if (!media) return
    const previous = document.title
    document.title = `${media.name} | Alexandre Perez`
    return () => { document.title = previous }
  }, [slug, media])

  if (!media) {
    return (
      <main className="case-page case-missing" id="main">
        <h1>{dict.casePage.missing}</h1>
        <Link className="link-next" to="/projets">{dict.casePage.missingLink}</Link>
      </main>
    )
  }

  const text = dict.cases[media.slug]
  const entry = { media, text, lang }
  const others = caseMedia.filter(item => item.slug !== media.slug && item.pole === media.pole)
  const links = media.links.map((url, index) => ({ url, label: text.linkLabels[index] ?? url }))

  return (
    <main className={`case-page case-${media.accent}`} id="main">
      <section className="case-hero">
        <div className="case-hero-grain" aria-hidden="true" />
        <div className="case-hero-inner">
          <div>
            <Link className="case-back link-back" to="/projets">{dict.casePage.back}</Link>
            <m.div
              className="case-identity"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {media.icon
                ? <img src={media.icon} alt="" width={54} height={54} decoding="async" />
                : <span className="case-monogram" aria-hidden="true">{media.name[0]}</span>}
              <span>{media.name}</span>
            </m.div>
            <p className="case-hero-eyebrow">{text.eyebrow}</p>
            <h1><SplitText text={text.title} /></h1>
            <p className="case-kicker">{media.num} / {text.kind}<i /> {text.status}</p>
            <m.p
              className="case-lead"
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {text.lead}
            </m.p>
            <div className="case-hero-actions">
              {links[0] && (
                <Magnetic>
                  <a className="case-pill link-out" href={links[0].url} target="_blank" rel="noopener noreferrer">{links[0].label}</a>
                </Magnetic>
              )}
              {links.slice(1, 3).map(item => (
                <a className="case-ghost link-out" key={item.url} href={item.url} target="_blank" rel="noopener noreferrer">{item.label}</a>
              ))}
              {media.shots.length > 0 && <a className="case-ghost link-down" href="#captures">{dict.casePage.screens}</a>}
            </div>
          </div>
          <div className="case-hero-visual">
            <HeroVisual {...entry} />
            <span className="case-hero-caption">{text.imageLabel}</span>
          </div>
        </div>
        <m.div className="case-watermark" aria-hidden="true" style={reduced ? undefined : { x: watermarkX }}>{media.name}</m.div>
      </section>

      <section className="case-intro">
        <span className="case-index">{dict.casePage.ideaLabel}</span>
        <SplitText as="h2" text={text.intro} />
        <div className="case-intro-side">
          <Reveal as="p" dir="up" delay={0.08}>{text.introText}</Reveal>
          <Reveal dir="up" delay={0.14}>
            <div className="case-stack">{media.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
          </Reveal>
        </div>
      </section>

      {media.mobileShots && media.mobileShots.length > 0 && text.mobileCaptions && (
        <PinnedRow
          id="mobile"
          className="case-mobile"
          rowClassName="case-shots-row"
          label={`${media.name} ${dict.casePage.onPhone}`}
          head={(
            <div className="case-head">
              <div>
                <span className="case-index">{media.name} {dict.casePage.mobileLabel}</span>
                <h2>{text.mobileIntro?.title ?? `${dict.casePage.mobileTitle} ${dict.casePage.mobileTitleEm}`}</h2>
              </div>
              <p>{text.mobileIntro?.text}</p>
            </div>
          )}
        >
            {media.mobileShots.map((shot, index) => (
              <Reveal as="div" key={shot} dir={index % 2 ? 'right' : 'left'} delay={index * 0.05} amount={0.2}>
                <figure>
                  <Phone src={resolveImage(shot, lang)} alt={`${media.name}, ${(text.mobileCaptions?.[index] ?? '').toLowerCase()}`} />
                  <figcaption><span>{String(index + 1).padStart(2, '0')}</span>{text.mobileCaptions?.[index]}</figcaption>
                </figure>
              </Reveal>
            ))}
        </PinnedRow>
      )}

      <section className="case-features" id="experience">
        <div className="case-head">
          <div>
            <span className="case-index">{dict.casePage.experienceLabel}</span>
            <h2><SplitText text={dict.casePage.experienceTitle} /><br /><em className="case-em"><SplitText text={dict.casePage.experienceTitleEm} delay={0.08} /></em></h2>
          </div>
          <p>{dict.casePage.experienceText}</p>
        </div>
        <div className="case-feature-list">
          {text.features.map((feature, index) => (
            <Reveal as="article" key={feature.title} className="case-feature" dir={index % 2 ? 'right' : 'left'} delay={index * 0.04}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Deepdive {...entry} />
      <Gallery {...entry} />

      <section className="case-steps">
        <div className="case-head">
          <div>
            <span className="case-index">{dict.casePage.stepsLabel}</span>
            <SplitText as="h2" text={dict.casePage.stepsTitle} />
          </div>
          <p>{dict.casePage.stepsText}</p>
        </div>
        <div className="case-steps-grid">
          {text.steps.map((step, index) => (
            <Reveal as="div" key={step.title} className="case-step" dir="up" delay={index * 0.08}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="case-pricing" id="disponibilite">
        <div>
          <span className="case-index">{dict.casePage.pricingLabel}</span>
          <h2>{dict.casePage.pricingTitle}<br />{dict.casePage.pricingTitleEm}</h2>
        </div>
        <Reveal dir="right" className="case-panel">
          <span className="case-panel-label">{text.status}</span>
          <strong>{text.pricing}</strong>
          <p>{text.pricingNote}</p>
          <div className="case-panel-links">
            {links.map(item => (
              <a className="case-ghost link-out" key={item.url} href={item.url} target="_blank" rel="noopener noreferrer">{item.label}</a>
            ))}
            <Link className="case-ghost link-next" to="/contact">{dict.casePage.talk}</Link>
          </div>
          {media.qr && text.qrText && (
            <div className="case-qr">
              <img src={media.qr} alt={text.qrText} width={84} height={84} loading="lazy" />
              <p>{text.qrText}</p>
            </div>
          )}
        </Reveal>
      </section>

      <section className="case-faq">
        <div>
          <span className="case-index">{dict.casePage.faqLabel}</span>
          <h2>{dict.casePage.faqTitle}<br />{dict.casePage.faqTitleEm}</h2>
        </div>
        <div className="case-faq-list">
          {text.faq.map(item => (
            <details key={item.q}>
              <summary>{item.q}<i aria-hidden="true" /></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="case-next">
        <span className="case-index">{dict.casePage.nextLabel}</span>
        <div className="case-next-grid">
          {others.slice(0, 3).map((item, index) => (
            <Reveal as="div" key={item.slug} dir="up" delay={index * 0.07}>
              <Link className={`case-next-card case-${item.accent}`} to={`/projets/${item.slug}`}>
                <span>{dict.cases[item.slug].kind}</span>
                <h3>{item.name}</h3>
                <p>{dict.cases[item.slug].intro}</p>
                <b className="link-next">{dict.common.seeProject}</b>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  )
}
