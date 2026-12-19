import { Link } from 'react-router-dom'
import LanguageSelect from './LanguageSelect'
import { contact } from '../data/cv'
import { useT } from '../i18n'

export default function Footer() {
  const t = useT()
  return (
    <footer className="portfolio-footer">
      <span suppressHydrationWarning>{new Date().getFullYear()} Alexandre Perez</span>
      <div className="footer-links">
        <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={`mailto:${contact.email}`}>{t.footer.email}</a>
      </div>
      <div className="footer-end">
        <LanguageSelect compact />
        <Link to="/">{t.footer.backToTop}</Link>
      </div>
    </footer>
  )
}
