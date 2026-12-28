import { Writable } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'
import { I18nProvider } from './i18n'
import fr from './i18n/locales/fr'
import { pageMeta, publicPaths, urlOf } from './seo'

export { publicPaths, urlOf }

/** Renders one address in French, the language of the pre-rendered pages. */
export function render(url: string) {
  return new Promise<{ html: string; meta: ReturnType<typeof pageMeta> }>((resolve, reject) => {
    let html = ''
    const sink = new Writable({
      write(chunk, _encoding, done) { html += chunk; done() },
    })
    sink.on('finish', () => resolve({ html, meta: pageMeta(url, fr) }))
    const { pipe } = renderToPipeableStream(
      <I18nProvider initialLang="fr" initialDict={fr}>
        <StaticRouter location={url}><App /></StaticRouter>
      </I18nProvider>,
      // Whole pages are written to files: nothing is left to be moved in place by a script.
      { progressiveChunkSize: Infinity, onAllReady() { pipe(sink) }, onShellError: reject, onError: reject },
    )
  })
}
