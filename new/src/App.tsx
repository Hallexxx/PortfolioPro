import { Suspense, lazy, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { LazyMotion, domAnimation } from 'framer-motion'
import Navbar from './components/Navbar'
import PageTransition from './components/PageTransition'
import HomeExperience from './components/HomeExperience'
import Footer from './components/Footer'
import NotFound from './pages/NotFound'
import { ficheBySlug } from './data/fiches'
import { useT } from './i18n'
import { pageMeta } from './seo'

const Projects = lazy(() => import('./pages/Projects'))
const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const Fiche = lazy(() => import('./pages/Fiche'))
const CV = lazy(() => import('./pages/CV'))
const Contact = lazy(() => import('./pages/Contact'))

/** A project either follows the common case layout or has a page of its own. */
function ProjectPage() {
  const media = ficheBySlug(useParams().slug ?? '')
  return media ? <Fiche media={media} /> : <CaseStudy />
}

/** Keeps the head in step with the page after a client-side navigation or a language change. */
function HeadSync() {
  const { pathname } = useLocation()
  const t = useT()
  useEffect(() => {
    const meta = pageMeta(pathname, t)
    const set = (selector: string, attr: string, value: string) => document.querySelector(selector)?.setAttribute(attr, value)
    document.title = meta.title
    set('meta[name="description"]', 'content', meta.description)
    set('meta[property="og:title"]', 'content', meta.title)
    set('meta[property="og:description"]', 'content', meta.description)
    set('meta[property="og:url"]', 'content', meta.canonical)
    set('link[rel="canonical"]', 'href', meta.canonical)
    set('meta[name="robots"]', 'content', meta.robots ?? 'index, follow')
  }, [pathname, t])
  return null
}

export default function App() {
  const t = useT()
  return (
    <LazyMotion features={domAnimation} strict>
      <HeadSync />
      <a className="skip-link" href="#main">{t.nav.skip}</a>
      <Navbar />
      <PageTransition>
        <Suspense fallback={<div className="page-loading">{t.common.loading}</div>}>
          <Routes>
            <Route path="/" element={<HomeExperience />} />
            <Route path="/projets" element={<Projects />} />
            <Route path="/projets/immo-compta" element={<Navigate to="/projets/nidovya" replace />} />
            <Route path="/projets/:slug" element={<ProjectPage />} />
            <Route path="/cv" element={<CV />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Footer />
      </PageTransition>
    </LazyMotion>
  )
}
