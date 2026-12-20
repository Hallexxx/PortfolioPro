/**
 * Everything about a project that does not change with the language:
 * identifiers, images, links, technologies. The prose lives in src/i18n/locales.
 * A `{lang}` token in an image path is replaced by the active language code.
 */

export type ProjectId =
  | 'sillage' | 'paraphe' | 'planete-creche' | 'watchlist'
  | 'elan' | 'nova' | 'qualiecho' | 'nidovya'

export type CaseSlug =
  | 'sillage' | 'paraphe' | 'planete-creche' | 'watchlist' | 'elan'
  | 'nova' | 'qualiecho' | 'nidovya' | XrSlug

export type XrSlug = 'atlas' | 'agora' | 'praetor' | 'nidovya-vr'

export type ProjectMedia = {
  id: ProjectId
  accent: string
  stack: string[]
  image: string
  mobile?: string
  link?: string
}

export type CaseMedia = {
  slug: CaseSlug
  portfolioId?: ProjectId
  pole?: 'xr'
  name: string
  num: string
  accent: string
  icon?: string
  stack: string[]
  hero: { desktop?: string; desktop2?: string; phone?: string; phone2?: string }
  galleryKind: 'phone' | 'flat' | 'concept' | 'store'
  shots: string[]
  mobileShots?: string[]
  links: string[]
  qr?: string
  // Captures shown inside the headset preview, in the order of CaseText.vr.labels.
  vrScenes?: string[]
  deepdive?: {
    layout: 'phone' | 'web' | 'grid'
    stage?: string
    cards: (string | undefined)[]
    ribbon?: string[]
  }
}

/** Replaces the {lang} token in an image path with the active language. */
export const resolveImage = (src: string, lang: string) => src.replace('{lang}', lang)

export const projectMedia: ProjectMedia[] = [
  {
    id: 'sillage', accent: 'sillage',
    stack: ['React', 'Expo', 'Electron', 'Hono', 'Neon Postgres'],
    image: '/cases/sillage-app-aujourdhui.webp', mobile: '/cases/sillage-mobile-aujourdhui.webp',
    link: 'https://sillage-succession.fr',
  },
  {
    id: 'paraphe', accent: 'paraphe',
    stack: ['Next.js', 'Expo', 'Electron', 'TypeScript', 'Neon'],
    image: '/cases/paraphe-app-dossier.webp', mobile: '/cases/paraphe-mobile-dossier.webp',
  },
  {
    id: 'planete-creche', accent: 'creche',
    stack: ['React', 'React Native', 'Node.js', 'MongoDB'],
    image: '/cases/planete-web-dashboard.webp', mobile: '/cases/planete-native-accueil.webp',
    link: 'https://planete-creche.com',
  },
  {
    id: 'watchlist', accent: 'watchlist',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
    image: '/cases/watchlist/{lang}/accueil.webp', mobile: '/cases/watchlist/{lang}/programme.webp',
    link: 'https://watchlist-app.fr/',
  },
  {
    id: 'elan', accent: 'elan',
    stack: ['React Native', 'Expo', 'TypeScript'],
    image: '/cases/elan-mobile-accueil.webp',
  },
  {
    id: 'nova', accent: 'nova',
    stack: ['React', 'TypeScript', 'Node.js'],
    image: '/cases/nova-web-vitrine.webp', mobile: '/cases/nova-mobile-agent-dark.webp',
    link: 'https://alex-eliott.onrender.com',
  },
  {
    id: 'qualiecho', accent: 'qualiecho',
    stack: ['React Native', 'Expo', 'TypeScript'],
    image: '/cases/qualiecho-home.webp',
    link: 'https://qualiecho.onrender.com',
  },
  {
    id: 'nidovya', accent: 'immo',
    stack: ['React', 'React Native', 'TypeScript'],
    image: '/cases/immo-web-patrimoine.webp', mobile: '/cases/immo-mobile-patrimoine.webp',
    link: 'https://nidovya.fr',
  },
]

export const caseMedia: CaseMedia[] = [
  {
    slug: 'sillage', portfolioId: 'sillage', name: 'Sillage', num: '01', accent: 'sillage',
    icon: '/cases/sillage-icon.webp',
    stack: ['React', 'Vite', 'TypeScript', 'Expo', 'Electron', 'Hono', 'Neon Postgres'],
    hero: { desktop: '/cases/sillage-app-aujourdhui.webp', phone: '/cases/sillage-mobile-aujourdhui.webp', phone2: '/cases/sillage-mobile-demarches.webp' },
    // Visuels des stores : l'accroche est traduite, l'interface de l'app reste en français.
    galleryKind: 'store',
    shots: [
      '/cases/sillage/{lang}/accueil.webp',
      '/cases/sillage/{lang}/documents.webp',
      '/cases/sillage/{lang}/patrimoine.webp',
      '/cases/sillage/{lang}/simulateur.webp',
      '/cases/sillage/{lang}/famille.webp',
      '/cases/sillage/{lang}/preparer.webp',
    ],
    links: ['https://sillage-succession.fr'],
    deepdive: {
      layout: 'web',
      stage: '/cases/sillage-site-hero.webp',
      cards: [
        '/cases/sillage-app-demarches.webp',
        '/cases/sillage-app-courriers.webp',
        '/cases/sillage-app-patrimoine.webp',
        '/cases/sillage-app-notaire.webp',
        '/cases/sillage-app-aides.webp',
      ],
    },
  },
  {
    slug: 'paraphe', portfolioId: 'paraphe', name: 'Paraphe', num: '02', accent: 'paraphe',
    icon: '/cases/paraphe-icon.webp',
    stack: ['Next.js', 'React', 'TypeScript', 'Expo', 'Electron', 'Neon Postgres', 'API Claude'],
    hero: { desktop: '/cases/paraphe-app-dossier.webp', phone: '/cases/paraphe-mobile-dossier.webp' },
    galleryKind: 'phone',
    shots: [
      '/cases/paraphe-mobile-dossiers.webp',
      '/cases/paraphe-mobile-dossier.webp',
      '/cases/paraphe-mobile-fiche.webp',
      '/cases/paraphe-mobile-delais.webp',
      '/cases/paraphe-mobile-rendez-vous.webp',
      '/cases/paraphe-mobile-simulateur.webp',
    ],
    links: ['https://paraphepro.fr'],
    deepdive: {
      layout: 'web',
      stage: '/cases/paraphe-site-hero.webp',
      cards: [
        '/cases/paraphe-app-dossiers.webp',
        '/cases/paraphe-app-dossier.webp',
        '/cases/paraphe-app-delais.webp',
        '/cases/paraphe-app-simulateurs.webp',
      ],
    },
  },
  {
    slug: 'planete-creche', portfolioId: 'planete-creche', name: 'Planete Creche', num: '03', accent: 'creche',
    icon: '/cases/planete-icon.webp',
    stack: ['React', 'React Native', 'Node.js', 'MongoDB'],
    hero: { phone: '/cases/planete-native-accueil.webp', phone2: '/cases/planete-native-planning.webp' },
    galleryKind: 'phone',
    shots: [
      '/cases/planete-native-accueil.webp',
      '/cases/planete-native-planning.webp',
      '/cases/planete-native-enfant.webp',
      '/cases/planete-native-presences.webp',
    ],
    links: [
      'https://planete-creche.com',
      'https://play.google.com/store/apps/details?id=com.planetecreche.mobile',
      'https://planete-creche.com/tarifs',
    ],
    qr: '/cases/qr-planete.svg',
    deepdive: {
      layout: 'web',
      cards: [
        '/cases/planete-web-dashboard.webp',
        '/cases/planete-web-pilotage.webp',
        '/cases/planete-web-preinscriptions.webp',
        '/cases/planete-web-sites.webp',
      ],
    },
  },
  {
    slug: 'watchlist', portfolioId: 'watchlist', name: 'Watchlist', num: '04', accent: 'watchlist',
    icon: '/cases/watchlist-icon.webp',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'TMDB'],
    hero: { phone: '/cases/watchlist/{lang}/accueil.webp', phone2: '/cases/watchlist/{lang}/fiche.webp' },
    galleryKind: 'phone',
    shots: [
      '/cases/watchlist/{lang}/accueil.webp',
      '/cases/watchlist/{lang}/fiche.webp',
      '/cases/watchlist/{lang}/progression.webp',
      '/cases/watchlist/{lang}/programme.webp',
      '/cases/watchlist/{lang}/disponibilites.webp',
      '/cases/watchlist/{lang}/profil.webp',
    ],
    links: [
      'https://watchlist-app.fr/',
      'https://apps.apple.com/fr/app/watchlist/id6767681028',
      'https://play.google.com/store/apps/details?id=com.watchlist.cinememory.app',
    ],
    qr: '/cases/qr-watchlist.svg',
    deepdive: {
      layout: 'phone',
      cards: [
        '/cases/watchlist/{lang}/carte-3d.webp',
        '/cases/watchlist/{lang}/jeux.webp',
        '/cases/watchlist/{lang}/personnages.webp',
      ],
      ribbon: ['/cases/watchlist/{lang}/carte-tournage.webp', '/cases/watchlist/{lang}/quiz.webp'],
    },
  },
  {
    slug: 'elan', portfolioId: 'elan', name: 'Elan', num: '05', accent: 'elan',
    icon: '/cases/elan-icon.webp',
    stack: ['React Native', 'Expo', 'TypeScript'],
    hero: { desktop: '/cases/elan-accueil.webp', desktop2: '/cases/elan-seances.webp' },
    galleryKind: 'flat',
    shots: [
      '/cases/elan-accueil.webp',
      '/cases/elan-seances.webp',
      '/cases/elan-recettes.webp',
      '/cases/elan-catalogue.webp',
    ],
    mobileShots: [
      '/cases/elan-mobile-accueil.webp',
      '/cases/elan-mobile-seances.webp',
      '/cases/elan-mobile-seance-detail.webp',
      '/cases/elan-mobile-recettes.webp',
      '/cases/elan-mobile-courses.webp',
    ],
    links: [],
  },
  {
    slug: 'nova', portfolioId: 'nova', name: 'Nova', num: '06', accent: 'nova',
    stack: ['React', 'TypeScript', 'Node.js'],
    hero: { desktop: '/cases/nova-web-vitrine.webp', phone: '/cases/nova-mobile-agent-dark.webp' },
    galleryKind: 'phone',
    shots: [
      '/cases/nova-mobile-agents.webp',
      '/cases/nova-mobile-agent-dark.webp',
      '/cases/nova-mobile-activite.webp',
    ],
    links: ['https://alex-eliott.onrender.com'],
    deepdive: {
      layout: 'web',
      stage: '/cases/nova-web-vitrine.webp',
      cards: ['/cases/nova-web-dashboard.webp', '/cases/nova-web-agents.webp'],
    },
  },
  {
    slug: 'qualiecho', portfolioId: 'qualiecho', name: 'QualiEcho', num: '07', accent: 'qualiecho',
    icon: '/cases/qualiecho-icon.webp',
    stack: ['React Native', 'Expo', 'TypeScript'],
    hero: { phone: '/cases/qualiecho-home.webp', phone2: '/cases/qualiecho-surveys.webp' },
    galleryKind: 'phone',
    shots: [
      '/cases/qualiecho-home.webp',
      '/cases/qualiecho-surveys.webp',
      '/cases/qualiecho-builder.webp',
      '/cases/qualiecho-campaign.webp',
      '/cases/qualiecho-stats.webp',
      '/cases/qualiecho-evaluation.webp',
      '/cases/qualiecho-actions.webp',
      '/cases/qualiecho-survey-detail.webp',
    ],
    links: [
      'https://qualiecho.onrender.com',
      'https://www.caf.fr/sites/default/files/medias/511/Partenaires/Petite_enfance/Referentiel-national-qualite-accueil-jeune-enfant-2025.pdf',
    ],
    deepdive: { layout: 'grid', cards: [undefined, undefined, undefined, undefined] },
  },
  {
    slug: 'nidovya', portfolioId: 'nidovya', name: 'Nidovya', num: '08', accent: 'immo',
    icon: '/cases/immo-icon.webp',
    stack: ['React', 'React Native', 'TypeScript'],
    hero: { desktop: '/cases/immo-web-patrimoine.webp', phone: '/cases/immo-mobile-patrimoine.webp' },
    galleryKind: 'phone',
    shots: ['/cases/immo-mobile-patrimoine.webp', '/cases/immo-mobile-modules.webp'],
    links: ['https://nidovya.fr', 'https://nidovya.fr/pricing'],
    deepdive: { layout: 'web', stage: '/cases/immo-web-patrimoine.webp', cards: [] },
  },
  {
    slug: 'atlas', pole: 'xr', name: 'Atlas', num: 'XR 01', accent: 'xr',
    stack: ['WebXR', 'React Three Fiber', '@react-three/xr', 'TypeScript', 'World Bank API', 'UCDP'],
    hero: {},
    vrScenes: [
      '/cases/atlas-explorer.webp',
      '/cases/atlas-cours-ue.webp',
      '/cases/atlas-conflits.webp',
      '/cases/atlas-quiz.webp',
    ],
    galleryKind: 'flat',
    shots: [
      '/cases/atlas-explorer.webp',
      '/cases/atlas-pib.webp',
      '/cases/atlas-ue.webp',
      '/cases/atlas-conflits.webp',
    ],
    links: [],
    deepdive: {
      layout: 'web',
      cards: ['/cases/atlas-cours-ue.webp', '/cases/atlas-cours-conflits.webp', '/cases/atlas-quiz.webp'],
    },
  },
  {
    slug: 'agora', pole: 'xr', name: 'Agora', num: 'XR 02', accent: 'xr',
    stack: ['WebXR', 'React Three Fiber', '@react-three/xr', 'Cloudflare Workers', 'API Claude'],
    hero: {},
    galleryKind: 'concept',
    shots: [],
    links: [],
    deepdive: { layout: 'grid', cards: [undefined, undefined, undefined] },
  },
  {
    slug: 'praetor', pole: 'xr', name: 'Praetor', num: 'XR 03', accent: 'xr',
    stack: ['WebXR', 'React Three Fiber', '@react-three/xr', 'Cloudflare Workers', 'API Claude'],
    hero: {},
    galleryKind: 'concept',
    shots: [],
    links: [],
    deepdive: { layout: 'grid', cards: [undefined, undefined, undefined] },
  },
  {
    slug: 'nidovya-vr', pole: 'xr', name: 'Nidovya VR', num: 'XR 04', accent: 'xr',
    stack: ['WebXR', 'React Three Fiber', '@react-three/xr'],
    hero: {},
    galleryKind: 'concept',
    shots: [],
    links: [],
    deepdive: { layout: 'grid', cards: [undefined, undefined, undefined] },
  },
]

export const xrMedia = caseMedia.filter(entry => entry.pole === 'xr')

export const caseMediaBySlug = (slug: string) => caseMedia.find(entry => entry.slug === slug)
export const caseMediaByProject = (id: string) => caseMedia.find(entry => entry.portfolioId === id)
