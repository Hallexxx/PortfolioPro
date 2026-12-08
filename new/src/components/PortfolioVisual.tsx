import { resolveImage, type ProjectMedia } from '../data/structure'
import { useI18n } from '../i18n'

const PHONE_ONLY = new Set(['watchlist', 'elan', 'qualiecho'])

export default function PortfolioVisual({ media, name, compact = false }: { media: ProjectMedia; name: string; compact?: boolean }) {
  const { lang, dict } = useI18n()
  const phoneOnly = PHONE_ONLY.has(media.id)
  const desktop = resolveImage(media.image, lang)
  const phone = resolveImage(media.mobile ?? media.image, lang)

  return (
    <div className={`portfolio-visual visual-${media.accent} ${phoneOnly ? 'visual-phone-only' : ''} ${compact ? 'visual-compact' : ''}`}>
      <div className="visual-halo" aria-hidden="true" />
      {!phoneOnly && (
        <div className="visual-laptop">
          <div className="visual-browser" aria-hidden="true"><i /><i /><i /><span>{name}</span></div>
          <img src={desktop} alt={`${name} ${dict.casePage.onDesktop}`} loading="lazy" decoding="async" width={1600} height={1000} />
          <div className="visual-laptop-foot" aria-hidden="true" />
        </div>
      )}
      {(media.mobile || phoneOnly) && (
        <div className="visual-phone">
          <div className="visual-phone-island" aria-hidden="true" />
          <img src={phoneOnly ? desktop : phone} alt={`${name} ${dict.casePage.onPhone}`} loading="lazy" decoding="async" width={736} height={1594} />
        </div>
      )}
    </div>
  )
}
