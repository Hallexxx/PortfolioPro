import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { LANGUAGES, useI18n, type Lang } from '../i18n'
import './LanguageSelect.css'

export default function LanguageSelect({ compact = false }: { compact?: boolean }) {
  const { lang, dict, setLang, switching } = useI18n()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(() => LANGUAGES.findIndex(entry => entry.code === lang))
  const root = useRef<HTMLDivElement>(null)
  const listId = useId()
  const reduced = useReducedMotion()
  const current = LANGUAGES.find(entry => entry.code === lang) ?? LANGUAGES[0]

  useEffect(() => {
    if (!open) return
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const choose = (next: Lang) => {
    setLang(next)
    setOpen(false)
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) { setOpen(true); return }
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActive(index => (index + step + LANGUAGES.length) % LANGUAGES.length)
      return
    }
    if (open && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault()
      choose(LANGUAGES[active].code)
    }
  }

  return (
    <div className={`lang-select ${compact ? 'is-compact' : ''} ${switching ? 'is-busy' : ''}`} ref={root}>
      <button
        type="button"
        className="lang-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${dict.nav.languageHint}. ${current.native}`}
        onClick={() => { setOpen(value => !value); setActive(LANGUAGES.findIndex(entry => entry.code === lang)) }}
        onKeyDown={onKeyDown}
      >
        <span className="lang-code">{current.code}</span>
        <span className="lang-name">{current.native}</span>
        <span className={`lang-caret ${open ? 'is-open' : ''}`} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <m.ul
            id={listId}
            role="listbox"
            className="lang-list"
            aria-label={dict.nav.language}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {LANGUAGES.map((entry, index) => (
              <li key={entry.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={entry.code === lang}
                  className={`lang-option ${entry.code === lang ? 'is-current' : ''} ${index === active ? 'is-active' : ''}`}
                  onPointerEnter={() => setActive(index)}
                  onClick={() => choose(entry.code)}
                >
                  <span className="lang-code">{entry.code}</span>
                  <span className="lang-name">{entry.native}</span>
                  <span className="lang-mark" aria-hidden="true" />
                </button>
              </li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
