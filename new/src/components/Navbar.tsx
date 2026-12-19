import { useEffect, useState } from 'react'
import { m, useScroll } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import LanguageSelect from './LanguageSelect'
import { useT } from '../i18n'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  // Netlify serves pages with a trailing slash: /projets/ is the same page as /projets.
  const path = location.pathname.replace(/\/+$/, '') || '/'
  const current = (to: string) => path + location.hash === to || (path === to && !location.hash)
  const { scrollYProgress } = useScroll()
  const t = useT()

  useEffect(() => setOpen(false), [location.pathname])

  const links = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.projects, to: '/projets' },
    { label: t.nav.xr, to: '/projets#xr' },
    { label: t.nav.cv, to: '/cv' },
    { label: t.nav.contact, to: '/contact' },
  ]

  return (
    <>
      <m.div className="nav-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <nav className="portfolio-nav" aria-label={t.nav.home}>
        <div className="nav-inner">
          <Link className="nav-brand" to="/">
            Alexandre Perez<span>.</span>
            <small>Portfolio</small>
          </Link>
          <div className="nav-links">
            {links.slice(0, 4).map(link => (
              <Link key={link.to} to={link.to} aria-current={current(link.to) ? 'page' : undefined}>{link.label}</Link>
            ))}
          </div>
          <div className="nav-end">
            <LanguageSelect />
            <Link className="nav-contact" to="/contact">{t.nav.cta}</Link>
            <button className="nav-menu" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav">
              {open ? t.nav.close : t.nav.menu}
            </button>
          </div>
        </div>
        {open && (
          <div id="mobile-nav" className="nav-mobile">
            {links.map(link => (
              <Link key={link.to} to={link.to} aria-current={current(link.to) ? 'page' : undefined}>{link.label}</Link>
            ))}
          </div>
        )}
      </nav>
    </>
  )
}
