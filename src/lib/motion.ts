import { useEffect, useRef, useState, type PointerEvent, type RefObject } from 'react'

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Adds "in" to every .reveal element under the ref when it enters the screen. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { rootMargin: '0px 0px -8%' })
    ref.current?.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return ref
}

/** Position of the pointer inside a .glow card, for its light. */
export function trackGlow(e: PointerEvent<HTMLElement>) {
  const b = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - b.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - b.top}px`)
}

/** Eases a number towards its target whenever the target changes. */
export function useEased(target: number, ms = 450) {
  const [value, set] = useState(target)
  const now = useRef(target)
  useEffect(() => {
    if (calm()) { now.current = target; return set(target) }
    const from = now.current, start = performance.now()
    let id = 0
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - start) / ms))
      now.current = from + (target - from) * (1 - (1 - p) ** 3)
      set(now.current)
      if (p < 1) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [target, ms])
  return value
}

/** Leans a card towards the pointer, as if it were pressed at that point. Its parent needs a perspective. */
export function tilt(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  if (calm()) return
  const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5
  if (!el.style.rotate) el.addEventListener('pointerleave', () => { el.style.rotate = '' }, { once: true })
  el.style.rotate = `${(-y).toFixed(3)} ${x.toFixed(3)} 0 ${(Math.hypot(x, y) * 15).toFixed(2)}deg`
}

const clamp = (n: number) => Math.min(1, Math.max(0, n))
/** Distance from the top of the document. Transforms do not change it, so it is safe to measure while moving. */
function topOf(el: HTMLElement) { let y = 0; for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) y += e.offsetTop; return y }

/**
 * Turns the scroll into depth, on phones and computers alike. Mark an element with data-depth:
 * rise (stands up from lying flat), left or right (opens like a door on that side, then folds away at the top),
 * door (opens only), slide or back (moves sideways).
 */
export function useDepth(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (calm() || !root.current) return
    let id = 0
    const draw = () => {
      id = 0
      const H = innerHeight, all = [...root.current?.querySelectorAll<HTMLElement>('[data-depth]') ?? []]
      const seen = all.map(el => ({ el, kind: el.dataset.depth!, top: topOf(el) - scrollY, h: el.offsetHeight })) // read everything first, then write
      for (const { el, kind, top, h } of seen) {
        if (top > H * 1.4 || top + h < -H * 0.4) continue
        const p = clamp((H - top) / (H * (kind === 'rise' ? 0.62 : 0.5))), t = (1 - p) ** 1.6
        if (kind === 'slide' || kind === 'back') { const k = clamp((H - top) / (H + h)); el.style.transform = `translateX(${kind === 'slide' ? -3 - 26 * k : -29 + 26 * k}%)`; continue }
        const away = kind === 'left' || kind === 'right' ? clamp((H * 0.36 - top - h) / (H * 0.3)) : 0
        if (!t && !away) { el.style.transform = ''; continue }
        if (away) { el.style.transformOrigin = '50% 100%'; el.style.transform = `perspective(900px) rotateX(${(away * 62).toFixed(2)}deg)` }
        else if (kind === 'rise') { el.style.transformOrigin = '50% 32%'; el.style.transform = `perspective(1000px) translateY(${(t * 70).toFixed(1)}px) rotateX(${(t * Math.min(44, Math.max(24, 26000 / h))).toFixed(2)}deg) scale(${(1 - t * 0.1).toFixed(3)})` }
        else { const side = kind === 'left' ? 1 : -1; el.style.transformOrigin = side > 0 ? '0 50%' : '100% 50%'; el.style.transform = `perspective(900px) rotateY(${(side * t * 64).toFixed(2)}deg)` }
      }
    }
    const ask = () => { if (!id) id = requestAnimationFrame(draw) }
    draw()
    const size = new ResizeObserver(ask); size.observe(document.body)
    addEventListener('scroll', ask, { passive: true })
    return () => { cancelAnimationFrame(id); size.disconnect(); removeEventListener('scroll', ask) }
  }, [root])
}
