import { Link } from 'react-router-dom'
import { useT } from '../i18n'
import './PortfolioPages.css'

export default function NotFound() {
  const t = useT()
  return (
    <main className="portfolio-page not-found-page" id="main">
      <header className="page-hero">
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.text}</p>
        <div className="not-found-links">
          <Link className="link-back" to="/">{t.notFound.home}</Link>
          <Link to="/projets">{t.notFound.projects}</Link>
        </div>
      </header>
    </main>
  )
}
