import { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LazyMotion, domAnimation } from 'framer-motion'
import Navbar from './components/Navbar'
import PageTransition from './components/PageTransition'
import HomeExperience from './components/HomeExperience'
import Footer from './components/Footer'
import { useT } from './i18n'

const Projects = lazy(() => import('./pages/Projects'))
const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const CV = lazy(() => import('./pages/CV'))
const Contact = lazy(() => import('./pages/Contact'))

export default function App() {
  const t = useT()
  return (
    <LazyMotion features={domAnimation} strict>
      <BrowserRouter>
        <a className="skip-link" href="#main">{t.nav.skip}</a>
        <Navbar />
        <PageTransition>
          <Suspense fallback={<div className="page-loading">{t.common.loading}</div>}>
            <Routes>
              <Route path="/" element={<HomeExperience />} />
              <Route path="/projets" element={<Projects />} />
              <Route path="/projets/immo-compta" element={<Navigate to="/projets/nidovya" replace />} />
              <Route path="/projets/:slug" element={<CaseStudy />} />
              <Route path="/cv" element={<CV />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<HomeExperience />} />
            </Routes>
          </Suspense>
          <Footer />
        </PageTransition>
      </BrowserRouter>
    </LazyMotion>
  )
}
