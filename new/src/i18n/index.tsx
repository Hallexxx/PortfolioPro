import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Dictionary } from './types'

export const LANGUAGES = [
  { code: 'fr', label: 'Francais', native: 'Français' },
  { code: 'en', label: 'English', native: 'English' },
  { code: 'es', label: 'Spanish', native: 'Español' },
  { code: 'de', label: 'German', native: 'Deutsch' },
  { code: 'it', label: 'Italian', native: 'Italiano' },
  { code: 'pt', label: 'Portuguese', native: 'Português' },
] as const

export type Lang = (typeof LANGUAGES)[number]['code']

const CODES = LANGUAGES.map(entry => entry.code) as readonly string[]
const STORAGE_KEY = 'portfolio-lang'
const FALLBACK: Lang = 'en'

const loaders: Record<Lang, () => Promise<{ default: Dictionary }>> = {
  fr: () => import('./locales/fr'),
  en: () => import('./locales/en'),
  es: () => import('./locales/es'),
  de: () => import('./locales/de'),
  it: () => import('./locales/it'),
  pt: () => import('./locales/pt'),
}

const isLang = (value: string | null | undefined): value is Lang => !!value && CODES.includes(value)

/** The language the visitor asked for: their own choice first, then the browser. */
export function detectLang(): Lang {
  if (typeof window === 'undefined') return FALLBACK
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    // Private browsing can refuse storage; the browser language still works.
  }
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const tag of preferred) {
    const base = tag.toLowerCase().split('-')[0]
    if (isLang(base)) return base
  }
  return FALLBACK
}

export const loadDictionary = (lang: Lang) => loaders[lang]().then(module => module.default)

type I18nValue = { lang: Lang; dict: Dictionary; setLang: (next: Lang) => void; switching: boolean }

const I18nContext = createContext<I18nValue | null>(null)

export function I18nProvider({ initialLang, initialDict, children }: { initialLang: Lang; initialDict: Dictionary; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const [dict, setDict] = useState<Dictionary>(initialDict)
  const [switching, setSwitching] = useState(false)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = dict.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', dict.meta.description)
  }, [lang, dict])

  const setLang = useCallback((next: Lang) => {
    if (next === lang) return
    setSwitching(true)
    loadDictionary(next)
      .then(loaded => {
        setDict(loaded)
        setLangState(next)
        try { window.localStorage.setItem(STORAGE_KEY, next) } catch { /* storage refused */ }
      })
      .finally(() => setSwitching(false))
  }, [lang])

  const value = useMemo(() => ({ lang, dict, setLang, switching }), [lang, dict, setLang, switching])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n must be used inside I18nProvider')
  return value
}

/** Shortcut for components that only read copy. */
export const useT = () => useI18n().dict
