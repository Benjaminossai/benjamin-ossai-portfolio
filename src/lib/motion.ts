import { useEffect, useRef, useState, type PointerEvent } from 'react'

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
  if (e.pointerType !== 'mouse' || calm()) return
  const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5
  if (!el.style.rotate) el.addEventListener('pointerleave', () => { el.style.rotate = '' }, { once: true })
  el.style.rotate = `${(-y).toFixed(3)} ${x.toFixed(3)} 0 ${(Math.hypot(x, y) * 15).toFixed(2)}deg`
}
