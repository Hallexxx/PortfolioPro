import { useEffect, useRef, type CSSProperties } from 'react'
import { skillGroups } from '../data/cv'
import './Portrait.css'

// Where each layer is cut in the photo, in percent of its height: neck, chest, waist.
const cuts = [0, 32, 55, 78, 100]
const layerKeys = ['frontend', 'backend', 'data', 'ops']
const band = (index: number) => ({ '--haut': `${cuts[index]}%`, '--bas': `${100 - cuts[index + 1]}%`, '--sens': index % 2 ? 1 : -1 }) as CSSProperties

/**
 * One photo cut into the four layers of an app. Scrolling slides the bands apart,
 * shows what each layer is, then puts the portrait back together (Portrait.css).
 * Without scroll-driven animations the photo stays whole and the layers are a plain list.
 */
export default function Portrait({ layers }: { layers: string[] }) {
  const figure = useRef<HTMLElement>(null)

  // The bands drift by a few pixels with the cursor.
  useEffect(() => {
    if (!window.matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return
    const follow = (event: PointerEvent) => figure.current?.style.setProperty('--souris', (event.clientX / window.innerWidth * 2 - 1).toFixed(3))
    window.addEventListener('pointermove', follow, { passive: true })
    return () => window.removeEventListener('pointermove', follow)
  }, [])

  return (
    <div className="portrait-piste">
      <figure className="portrait" ref={figure}>
        <div className="portrait-corps">
          <span className="portrait-fond" aria-hidden="true" />
          {layers.map((layer, index) => <span className="portrait-rail" style={band(index)} key={layer} aria-hidden="true" />)}
          <ul className="portrait-couches">
            {layers.map((layer, index) => (
              <li key={layer} style={band(index)}>
                <strong>{layer}</strong>
                <span>{skillGroups.find(group => group.key === layerKeys[index])?.items.slice(0, 3).join(', ')}</span>
              </li>
            ))}
          </ul>
          {layers.map((layer, index) => (
            <div className="portrait-bande" style={band(index)} key={layer}>
              <img src="/portrait-detoure.webp" alt={index ? '' : 'Alexandre Perez'} width={640} height={1092} decoding="async" />
            </div>
          ))}
        </div>
      </figure>
    </div>
  )
}
