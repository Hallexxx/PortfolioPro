import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { I18nProvider, detectLang, loadDictionary } from './i18n'
import './index.css'

// The dictionary is fetched before the first paint, so no screen ever flashes
// in the wrong language. Only the visitor's own language is downloaded.
const lang = detectLang()
const dict = await loadDictionary(lang)

document.documentElement.lang = lang

const app = (
  <I18nProvider initialLang={lang} initialDict={dict}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </I18nProvider>
)

// A pre-rendered page keeps its HTML. The inline script after #root empties it
// when it does not match the address or the visitor's language (see scripts/prerender.mjs).
const root = document.getElementById('root')!
if (root.dataset.route) hydrateRoot(root, app)
else createRoot(root).render(app)
