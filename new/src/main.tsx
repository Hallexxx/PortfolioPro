import { createRoot } from 'react-dom/client'
import App from './App'
import { I18nProvider, detectLang, loadDictionary } from './i18n'
import './index.css'

// The dictionary is fetched before the first paint, so no screen ever flashes
// in the wrong language. Only the visitor's own language is downloaded.
const lang = detectLang()
const dict = await loadDictionary(lang)

document.documentElement.lang = lang

createRoot(document.getElementById('root')!).render(
  <I18nProvider initialLang={lang} initialDict={dict}>
    <App />
  </I18nProvider>,
)
