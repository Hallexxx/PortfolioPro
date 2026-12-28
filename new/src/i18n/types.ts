import type { CaseSlug, ProjectId, XrSlug } from '../data/structure'
import type { FicheSlug, FicheSummary } from '../fiches/index.ts'

export type Pair = { title: string; text: string }

export type ProjectText = {
  name: string
  field: string
  description: string
  contribution: string
  details: string[]
}

export type CaseText = {
  kind: string
  status: string
  eyebrow: string
  title: string
  lead: string
  intro: string
  introText: string
  chip?: string
  features: Pair[]
  steps: Pair[]
  shotCaptions: string[]
  mobileCaptions?: string[]
  mobileIntro?: Pair
  imageLabel: string
  pricing: string
  pricingNote: string
  linkLabels: string[]
  qrText?: string
  faq: { q: string; a: string }[]
  deepdive?: {
    index: string
    title: string
    titleEm: string
    text: string
    stageAlt?: string
    stageUrl?: string
    cards: { tag: string; title: string; text: string; alt?: string; url?: string; small?: string }[]
    ribbon?: { tag: string; title: string; text: string; alts: string[] }
    note?: Pair
  }
  // Interactive preview of an XR app inside a headset: one label per scene.
  vr?: { label: string; labels: string[]; hint: string; note: string }
}

export type XrPole = {
  label: string
  title: string
  titleEm: string
  text: string
  targets: string[]
  cta: string
}

export type XrText = { pole: XrPole; cases: Record<XrSlug, CaseText> }

/** Pages with their own art direction: summaries come from the studio site, the rest is written here. */
export type FichesText = {
  sheets: { title: string; titleEm: string; text: string; cta: string }
  made: string
  madeText: string
  next: string
  making: Record<FicheSlug, Pair>
  summaries: Record<FicheSlug, FicheSummary>
}

export type TimelineText = { title: string; summary: string; lines: string[] }

export type Dictionary = {
  code: string
  name: string
  meta: { title: string; description: string }
  nav: {
    home: string
    projects: string
    cv: string
    contact: string
    cta: string
    menu: string
    close: string
    language: string
    languageHint: string
    skip: string
    xr: string
  }
  footer: { backToTop: string; email: string }
  notFound: { title: string; text: string; home: string; projects: string }
  common: { loading: string; readCase: string; openProduct: string; seeProject: string; allProjects: string }
  home: {
    xrNote: string
    greeting: string
    iAm: string
    typed: string[]
    lead: string
    hire: string
    seeWork: string
    base: string
    scroll: string
    figures: { value: number; suffix: string; label: string; detail: string }[]
    approach: { quote: string; quoteEm: string; label: string; text: string }
    about: {
      label: string
      title: string
      titleEm: string
      text: string
      identity: { label: string; value: string; href?: string }[]
      link: string
    }
    work: { label: string; title: string; titleEm: string; text: string }
    capabilities: { label: string; title: string; titleEm: string; items: Pair[]; link: string }
    more: { label: string; title: string; titleEm: string }
    outro: { label: string; title: string; titleEm: string; text: string; cta: string }
  }
  projectsPage: {
    index: string
    title: string
    titleEm: string
    lead: string
    myWork: string
    features: string
    concepts: { label: string; title: string; text: string; cta: string }
    cta: { label: string; title: string; button: string }
  }
  cvPage: {
    role: string
    title: string
    titleEm: string
    lead: string
    download: string
    contact: string
    tags: string[]
    figures: { value: string; label: string; detail: string }[]
    casesLabel: string
    casesDetail: string
    skills: { label: string; title: string; titleEm: string; text: string; groups: { key: string; title: string; text: string }[] }
    stack: { label: string; title: string }
    experience: { label: string; title: string; titleEm: string; text: string }
    education: { label: string; title: string; titleEm: string; text: string }
    projects: { label: string; title: string; titleEm: string; text: string }
    outro: { label: string; title: string; text: string; projects: string; download: string }
    timeline: Record<string, TimelineText>
  }
  contactPage: {
    sendAside: string
    send: string
    sending: string
    sent: string
    failed: string
    invalid: string
    website: string
    index: string
    title: string
    titleEm: string
    lead: string
    asideLabel: string
    asideTitle: string
    asideText: string
    writeDirect: string
    formLabel: string
    name: string
    namePlaceholder: string
    email: string
    emailPlaceholder: string
    subject: string
    subjectPlaceholder: string
    subjects: string[]
    message: string
    messagePlaceholder: string
    submit: string
    back: string
    mailName: string
    mailEmail: string
  }
  casePage: {
    back: string
    missing: string
    missingLink: string
    ideaLabel: string
    mobileLabel: string
    mobileTitle: string
    mobileTitleEm: string
    experienceLabel: string
    experienceTitle: string
    experienceTitleEm: string
    experienceText: string
    galleryLabel: string
    galleryTitle: string
    stepsLabel: string
    stepsTitle: string
    stepsText: string
    pricingLabel: string
    pricingTitle: string
    pricingTitleEm: string
    talk: string
    faqLabel: string
    faqTitle: string
    faqTitleEm: string
    nextLabel: string
    screens: string
    onDesktop: string
    onPhone: string
  }
  projects: Record<ProjectId, ProjectText>
  cases: Record<CaseSlug, CaseText>
  xr: XrPole
  fiches: FichesText
}
