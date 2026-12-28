import type { FicheSlug } from '../fiches/index.ts'

/** Projects whose page comes from the studio site (src/fiches). Kept out of caseMedia, which the studio reads back. */
export type FicheMedia = {
  slug: FicheSlug
  pole?: 'xr'
  stack: string[]
  // Capture shown on the cards that lead to the page.
  image: string
}

export const ficheMedia: FicheMedia[] = [
  { slug: 'redite', image: '/atelier/projets/redite/atelier.webp', stack: ['TypeScript', 'Canvas', 'Capacitor', 'Electron', 'Hono', 'Neon Postgres'] },
  { slug: 'a-tatons', image: '/atelier/affiches/a-tatons/{lang}/1.webp', stack: ['Preact', 'TypeScript', 'WebSocket', 'WebRTC', 'Capacitor', 'Neon Postgres'] },
  { slug: 'mine-de-rien', image: '/atelier/affiches/mine-de-rien/{lang}/1.webp', stack: ['Next.js', 'React', 'TypeScript', 'Capacitor', 'Drizzle', 'Neon Postgres'] },
  { slug: 'marginalia', image: '/atelier/affiches/marginalia/{lang}/1.webp', stack: ['React Native', 'Expo', 'React Three Fiber', 'Next.js', 'Fastify', 'PostgreSQL'] },
  { slug: 'sourdine', image: '/atelier/affiches/sourdine/{lang}/ecran-accueil.webp', stack: ['SwiftUI', 'watchOS', 'Kotlin', 'Wear OS', 'Hono', 'Neon Postgres'] },
  { slug: 'sellerine', pole: 'xr', image: '/atelier/projets/sellerine/casque.webp', stack: ['WebXR', 'React Three Fiber', '@react-three/xr', 'TypeScript', 'Zustand'] },
  { slug: 'demontoir', pole: 'xr', image: '/atelier/projets/demontoir/casque.webp', stack: ['WebXR', 'React Three Fiber', '@react-three/xr', 'TypeScript', 'Zustand'] },
  { slug: 'praetor', pole: 'xr', image: '/atelier/projets/praetor/casque.webp', stack: ['WebXR', 'React Three Fiber', '@react-three/xr', 'TypeScript', 'Web Workers'] },
  { slug: 'nidovya-vr', pole: 'xr', image: '/atelier/projets/nidovya-vr/casque.webp', stack: ['WebXR', 'React Three Fiber', '@react-three/xr', 'TypeScript', 'Web Workers'] },
]

export const ficheBySlug = (slug: string) => ficheMedia.find(entry => entry.slug === slug)
