/** CV facts that do not change with the language. Prose lives in src/i18n/locales. */

export type TimelineKind = 'experience' | 'education' | 'project'

export type TimelineEntry = {
  id: string
  kind: TimelineKind
  period: string
  organization: string
  location: string
  technologies: string[]
  caseSlug?: string
}

export const timeline: TimelineEntry[] = [
  {
    id: 'kletel', kind: 'experience', period: '2025 - 2026',
    organization: 'Kletel Multimedia', location: 'Nice',
    technologies: ['React Native', 'React', '4D', 'Apache', 'WordPress'],
  },
  {
    id: 'ifsi', kind: 'experience', period: '2025', organization: 'IFSI', location: 'Nice',
    technologies: ['WordPress', 'React Native', 'PHP'],
  },
  {
    id: 'paris8', kind: 'experience', period: '2024', organization: 'Universite Paris 8', location: 'Paris',
    technologies: ['Python', 'Django', 'Google Cloud'],
  },
  {
    id: 'atout-france', kind: 'experience', period: '2021 - 2022',
    organization: 'Atout France', location: 'Paris',
    technologies: ['HTML', 'CSS', 'Figma'],
  },
  {
    id: 'master', kind: 'education', period: '2025 - 2027',
    organization: 'Ynov Sophia Antipolis', location: 'Sophia Antipolis',
    technologies: ['Architecture', 'Qualite', 'Conception produit'],
  },
  {
    id: 'bachelor', kind: 'education', period: '2022 - 2025',
    organization: 'Ynov Sophia Antipolis', location: 'Sophia Antipolis',
    technologies: ['JavaScript', 'React', 'Node.js', 'SQL', 'MongoDB'],
  },
  {
    id: 'bac', kind: 'education', period: '2022', organization: 'Bac Pro Systemes Numeriques', location: 'France',
    technologies: ['Systemes', 'Reseau'],
  },
  {
    id: 'sillage', kind: 'project', period: '2026', organization: 'Projet personnel', location: 'Web, Mac, mobile',
    technologies: ['React', 'Expo', 'Electron', 'Hono', 'Neon Postgres'], caseSlug: 'sillage',
  },
  {
    id: 'paraphe', kind: 'project', period: '2026', organization: 'Projet personnel', location: 'Web, Mac, iPhone',
    technologies: ['Next.js', 'Expo', 'Electron', 'Neon', 'API Claude'], caseSlug: 'paraphe',
  },
  {
    id: 'watchlist', kind: 'project', period: '2025 - 2026', organization: 'Projet personnel', location: 'iOS et Android',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'TMDB'], caseSlug: 'watchlist',
  },
  {
    id: 'yshare', kind: 'project', period: '2025', organization: 'Ynov', location: 'Full-stack',
    technologies: ['React', 'Node.js', 'Express', 'MySQL'],
  },
  {
    id: 'planete-creche', kind: 'project', period: '2024 - 2025', organization: 'Projet de reference', location: 'Full-stack',
    technologies: ['Angular', 'Laravel', 'MySQL'], caseSlug: 'planete-creche',
  },
]

export type SkillGroup = { key: string; items: string[] }

export const skillGroups: SkillGroup[] = [
  { key: 'frontend', items: ['React', 'React Native', 'TypeScript', 'Angular', 'Vue.js', 'Tailwind CSS', 'Expo'] },
  { key: 'backend', items: ['Node.js', 'Hono', 'Express', 'PHP (Laravel, Symfony)', 'Python (Django, Flask)', '4D'] },
  { key: 'data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Neon'] },
  { key: 'tools', items: ['Git', 'Figma', 'Postman', 'Xcode', 'Electron'] },
  { key: 'ops', items: ['Apache', 'SSL', 'Render', 'Netlify', 'EAS Build', 'WordPress'] },
]

export const marqueeStack = [
  'React', 'React Native', 'TypeScript', 'Node.js', 'Expo',
  'PostgreSQL', 'MongoDB', 'Tailwind', 'Electron', '4D', 'Apache',
]

export const contact = {
  email: 'alex.perezab470@gmail.com',
  github: 'https://github.com/Hallexxx',
  linkedin: 'https://www.linkedin.com/in/alexandre-perez-griessmann/',
  cv: '/cv_alexandre_perez.pdf',
}
