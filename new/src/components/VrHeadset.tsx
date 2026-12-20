import { useState, type PointerEvent } from 'react'
import './VrHeadset.css'

type Props = { scenes: string[]; labels: string[]; label: string; hint: string; note: string }

// The pointer position becomes --lx / --ly (-0.5 to 0.5): the headset tilts toward it and the
// view inside the lenses pans the other way, as when you turn your head in VR.
function look(event: PointerEvent<HTMLDivElement>) {
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--lx', ((event.clientX - box.left) / box.width - 0.5).toFixed(3))
  event.currentTarget.style.setProperty('--ly', ((event.clientY - box.top) / box.height - 0.5).toFixed(3))
}

function rest(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty('--lx')
  event.currentTarget.style.removeProperty('--ly')
}

export function VrHeadset({ scenes, labels, label, hint, note }: Props) {
  const [active, setActive] = useState(0)
  const lens = (eye: 'left' | 'right') => (
    <div className={`vr-lens vr-lens-${eye}`}>
      {scenes.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={eye === 'left' && index === active ? `${label}, ${labels[index]}` : ''}
          className={index === active ? 'is-active' : undefined}
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
          width={1440}
          height={900}
        />
      ))}
    </div>
  )

  return (
    <figure className="vr-sim">
      <div className="vr-stage" onPointerMove={look} onPointerLeave={rest}>
        <div className="vr-float">
          <div className="vr-headset">
            <span className="vr-strap" aria-hidden="true" />
            <div className="vr-shell">
              <div className="vr-face">
                {lens('left')}
                {lens('right')}
                <span className="vr-nose" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="vr-tabs" role="group" aria-label={label}>
        {labels.map((name, index) => (
          <button key={name} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
            {name}
          </button>
        ))}
      </div>
      <figcaption>
        <span>{hint}</span>
        <span>{note}</span>
      </figcaption>
    </figure>
  )
}
