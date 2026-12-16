import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { m, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import './motion.css'

const EASE = [0.22, 1, 0.36, 1] as const

type Dir = 'up' | 'down' | 'left' | 'right' | 'none'

const offset: Record<Dir, { x: number; y: number }> = {
  up: { x: 0, y: 32 },
  down: { x: 0, y: -32 },
  left: { x: -36, y: 0 },
  right: { x: 36, y: 0 },
  none: { x: 0, y: 0 },
}

/**
 * Reveals its content once, when it scrolls into view.
 * Only opacity and transform are animated: both run on the compositor,
 * so a page full of these still scrolls at full frame rate.
 */
export function Reveal({ children, dir = 'up', delay = 0, amount = 0.2, className, as = 'div' }: {
  children: ReactNode
  dir?: Dir
  delay?: number
  amount?: number
  className?: string
  as?: 'div' | 'section' | 'article' | 'span' | 'li' | 'p'
}) {
  const reduced = useReducedMotion()
  const Tag = m[as]
  if (reduced) return <Tag className={className}>{children}</Tag>
  const from = offset[dir]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, x: from.x, y: from.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

/** Heading that reveals word by word, each word rising from a clipped line. */
export function SplitText({ text, className, delay = 0, stagger = 0.04, as: Tag = 'span' }: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p'
}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  // The inner spans are clipped by their mask, so IntersectionObserver must watch the wrapper.
  const inView = useInView(ref, { once: true, amount: 0.1 })
  if (reduced) return <Tag className={className}>{text}</Tag>
  const words = text.split(' ')
  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {words.map((word, index) => (
        // A real space between words, so a wrapped line does not start with a leftover gap.
        <Fragment key={`${word}-${index}`}>
          {index > 0 && ' '}
          <span className="split-word" aria-hidden="true">
            <m.span
              initial={{ y: '135%' }}
              animate={inView ? { y: '0%' } : { y: '135%' }}
              transition={{ duration: 0.72, delay: delay + index * stagger, ease: EASE }}
            >
              {word}
            </m.span>
          </span>
        </Fragment>
      ))}
    </Tag>
  )
}

/** Button or link that leans toward the cursor. Pointer devices only. */
export function Magnetic({ children, className, strength = 0.28 }: { children: ReactNode; className?: string; strength?: number }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 240, damping: 20, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 240, damping: 20, mass: 0.35 })

  if (reduced) return <span className={className}>{children}</span>

  return (
    <m.span
      ref={ref}
      className={className}
      style={{ x: sx, y: sy, display: 'inline-flex' }}
      onPointerMove={event => {
        if (event.pointerType !== 'mouse') return
        const rect = ref.current?.getBoundingClientRect()
        if (!rect) return
        x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
        y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </m.span>
  )
}

/** Translates its content as the page scrolls past it. */
export function Parallax({ children, distance = 60, className }: { children: ReactNode; distance?: number; className?: string }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const raw = useTransform(scrollYProgress, [0, 1], [distance, -distance])
  const y = useSpring(raw, { stiffness: 90, damping: 26, mass: 0.4 })
  return <div ref={ref} className={className}><m.div style={reduced ? undefined : { y }}>{children}</m.div></div>
}

/** Counts up to `value` the first time it enters the viewport. */
export function Counter({ value, suffix = '', duration = 1300 }: { value: number; suffix?: string; duration?: number }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [shown, setShown] = useState(reduced ? value : 0)

  useEffect(() => {
    if (!inView || reduced) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      setShown(Math.round(value * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduced, value, duration])

  return <span ref={ref}>{shown}{suffix}</span>
}

/** Horizontal strip that loops forever, paused while off screen. */
export function Marquee({ items, speed = 38, reverse = false, className }: { items: string[]; speed?: number; reverse?: boolean; className?: string }) {
  const reduced = useReducedMotion()
  const sequence = [...items, ...items]
  return (
    <div className={`marquee ${className || ''}`} aria-hidden="true">
      <div
        className="marquee-track"
        style={reduced ? { animation: 'none' } : { animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' } as CSSProperties}
      >
        {sequence.map((item, index) => <span key={`${item}-${index}`}>{item}<i /></span>)}
      </div>
    </div>
  )
}

/**
 * Swaps between words: the old one slides out, the next slides in behind a mask.
 * Quieter than a typewriter, and it never reflows the line around it.
 */
export function RotatingWord({ words, interval = 2600, className }: { words: string[]; interval?: number; className?: string }) {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduced || words.length < 2) return
    const timer = window.setInterval(() => setIndex(current => (current + 1) % words.length), interval)
    return () => window.clearInterval(timer)
  }, [reduced, words.length, interval])

  if (reduced) return <span className={className}>{words[0]}</span>

  return (
    <span className={`rotating-word ${className || ''}`} aria-hidden="true">
      {words.map((word, position) => (
        <m.span
          key={word}
          className="rotating-word-item"
          initial={false}
          animate={position === index ? { y: '0%', opacity: 1 } : { y: position < index ? '-135%' : '135%', opacity: 0 }}
          // Opacity settles faster than the slide, so two words never sit on top of each other.
          transition={{ y: { duration: 0.62, ease: EASE }, opacity: { duration: 0.26, ease: 'easeOut' } }}
        >
          {word}
        </m.span>
      ))}
    </span>
  )
}

/**
 * A row of screenshots that slides from right to left as the page scrolls past it,
 * so the whole set goes by without the reader touching anything.
 * The travel is exactly the width that overflows, so the last shot lands flush.
 * Touch devices keep the plain swipeable row, which is what a thumb expects.
 */
export function ScrollRow({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  const reduced = useReducedMotion()
  const frame = useRef<HTMLDivElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  useEffect(() => {
    if (reduced) return undefined
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const measure = () => {
      const outer = frame.current
      const inner = rail.current
      if (!outer || !inner) return
      const overflow = inner.scrollWidth - outer.clientWidth
      // Below 48px there is nothing worth animating, and a thumb scrolls better than a transform.
      setDistance(pointer.matches && overflow > 48 ? overflow : 0)
    }
    measure()
    const observer = new ResizeObserver(measure)
    if (frame.current) observer.observe(frame.current)
    if (rail.current) observer.observe(rail.current)
    pointer.addEventListener('change', measure)
    return () => {
      observer.disconnect()
      pointer.removeEventListener('change', measure)
    }
  }, [reduced])

  // The track moves while the section is actually on screen, not while it is still below the fold.
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start 0.92', 'end 0.08'] })
  const raw = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const x = useSpring(raw, { stiffness: 120, damping: 30, mass: 0.35 })
  const sliding = distance > 0

  return (
    <div
      ref={frame}
      className={`scroll-row ${sliding ? 'is-sliding' : ''} ${className || ''}`}
      tabIndex={sliding ? undefined : 0}
      aria-label={label}
    >
      <m.div ref={rail} className="scroll-row-rail" style={sliding ? { x } : undefined}>
        {children}
      </m.div>
    </div>
  )
}

/**
 * Section pinned under the nav while its row of captures slides from right to left.
 * The page scroll drives the row directly, without a spring, so it stays smooth under a finger too.
 * With reduced motion or a very short window, it is a plain row you swipe.
 */
export function PinnedRow({ id, className, head, rowClassName, label, children }: {
  id?: string
  className?: string
  head: ReactNode
  rowClassName?: string
  label?: string
  children: ReactNode
}) {
  const reduced = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const sticky = useRef<HTMLDivElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    const outer = section.current
    const box = sticky.current
    const inner = rail.current
    if (reduced || !outer || !box || !inner) return undefined
    let span = 0
    let top = 0
    let frameId = 0
    const update = () => {
      frameId = 0
      const travel = outer.offsetHeight - box.offsetHeight
      const ratio = travel > 0 ? Math.min(Math.max((top - outer.getBoundingClientRect().top) / travel, 0), 1) : 0
      inner.style.transform = span ? `translate3d(${(-ratio * span).toFixed(1)}px,0,0)` : ''
    }
    const onScroll = () => {
      if (!frameId) frameId = requestAnimationFrame(update)
    }
    const measure = () => {
      const active = window.innerHeight >= 520
      setPinned(active)
      top = document.querySelector<HTMLElement>('.portfolio-nav')?.offsetHeight ?? 0
      const headBox = box.firstElementChild as HTMLElement | null
      box.style.setProperty('--pin-top', `${top}px`)
      box.style.setProperty('--head-h', `${headBox?.offsetHeight ?? 0}px`)
      span = active ? Math.max(inner.scrollWidth - box.clientWidth, 0) : 0
      outer.style.height = active ? `${span + window.innerHeight - top}px` : ''
      update()
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(inner)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frameId)
      outer.style.height = ''
      inner.style.transform = ''
    }
  }, [reduced])

  return (
    <section ref={section} id={id} className={`pin-row ${pinned ? 'is-pinned' : ''} ${className || ''}`}>
      <div ref={sticky} className="pin-row-sticky">
        {head}
        <div className={`scroll-row ${pinned ? 'is-sliding' : ''} ${rowClassName || ''}`} tabIndex={pinned ? undefined : 0} aria-label={label}>
          <div ref={rail} className="scroll-row-rail">{children}</div>
        </div>
      </div>
    </section>
  )
}
