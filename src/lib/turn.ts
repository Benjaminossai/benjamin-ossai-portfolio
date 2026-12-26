import { flushSync } from 'react-dom'
import { calm } from './motion'

/** Loads the case study code early, so a page change never shows a loading screen. App fills this in. */
export const warm = { load: (): Promise<unknown> => Promise.resolve(), turned: false }

const seen = (el: Element | null) => { const b = el?.getBoundingClientRect(); return !!b && b.bottom > 80 && b.top < innerHeight - 40 }
const tag = (el: Element | null, name: string) => { if (el) (el as HTMLElement).style.viewTransitionName = name }

/**
 * Changes page with one connected movement: the card of a project opens into the
 * header of its case study, and closes back into the card on the way home.
 */
export async function turnPage(slug: string, commit: () => void) {
  warm.turned = true
  if (slug) await Promise.race([warm.load().catch(() => {}), new Promise(done => setTimeout(done, 300))])
  if (calm() || !document.startViewTransition) return commit()
  const part = () => document.querySelector('[data-study]') ?? (slug ? document.querySelector(`[data-morph="${slug}"]`) : null)
  const old = part(), leaving = old?.getAttribute('data-study')
  if (seen(old)) tag(old, 'study')
  let now: Element | null = null
  const move = document.startViewTransition(() => {
    flushSync(commit)
    now = slug ? document.querySelector('[data-study]') : document.querySelector(`[data-morph="${leaving}"]`)
    if (seen(now)) tag(now, 'study')
  })
  move.finished.finally(() => { tag(old, ''); tag(now, '') })
}

/** Changes the theme with a circle that opens from the button. */
export function turnTheme(commit: () => void, x = innerWidth - 60, y = 32) {
  if (calm() || !document.startViewTransition) return commit()
  const root = document.documentElement
  root.classList.add('theming')
  const move = document.startViewTransition(() => flushSync(commit))
  move.ready.then(() => {
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 620, easing: 'cubic-bezier(.3,.7,.2,1)', pseudoElement: '::view-transition-new(root)' })
  }).catch(() => {})
  move.finished.finally(() => root.classList.remove('theming'))
}
