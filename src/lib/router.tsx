import { useEffect, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from 'react'
import { turnPage } from './turn'

/**
 * Small router. Normal builds use real paths (/projects/citymart).
 * The embed build uses plain #names, for hosts that only serve one page.
 * Links are always written as real paths: "/", "/projects/x" or "/#section".
 */
export const EMBED = import.meta.env.MODE === 'embed'
const PREFIX = 'project-'

function href(to: string) {
  if (!EMBED) return to
  if (to.startsWith('/projects/')) return '#' + PREFIX + to.slice(10)
  return to.includes('#') ? to.slice(to.indexOf('#')) : '#home'
}

function current() {
  if (EMBED) {
    const h = location.hash.slice(1)
    return h.startsWith(PREFIX) ? '/projects/' + h.slice(PREFIX.length) : '/'
  }
  return location.pathname.replace(/\/(index\.html)?$/, '') || '/'
}

const EVENTS = ['popstate', 'hashchange', 'app:navigate']
function subscribe(cb: () => void) {
  EVENTS.forEach(e => addEventListener(e, cb))
  return () => EVENTS.forEach(e => removeEventListener(e, cb))
}
const slugOf = (path: string) => (path.startsWith('/projects/') ? path.slice(10) : '')
export const usePath = () => useSyncExternalStore(subscribe, current)

/** After a page change, go to the #section in the address, or to the top. */
export function useScrollOnNavigate(path: string) {
  useEffect(() => {
    const place = () => {
      const id = location.hash.slice(1)
      const el = id && !id.startsWith(PREFIX) ? document.getElementById(id) : null
      if (el) el.scrollIntoView({ behavior: 'instant' })
      else scrollTo({ top: 0, behavior: 'instant' })
    }
    place()
    const frame = requestAnimationFrame(place) // again once the new page has been laid out
    return () => cancelAnimationFrame(frame)
  }, [path])
}

/** Shows another page of the site. */
function open(to: string) {
  return turnPage(slugOf(to.split('#')[0]), () => { history.pushState(null, '', href(to)); dispatchEvent(new Event('app:navigate')) })
}

/** Go to a link from code. */
export function navigate(to: string) {
  const [path, hash] = to.split('#')
  if ((path || '/') === current()) { history.pushState(null, '', href(to)); if (hash) document.getElementById(hash)?.scrollIntoView(); return }
  open(to)
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }
export function Link({ to, onClick, ...rest }: Props) {
  const url = href(to)
  function go(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e)
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const [path, hash] = to.split('#')
    if (path === current()) {
      if (hash) return // same page: the browser scrolls
      e.preventDefault()
      history.pushState(null, '', href(path))
      return scrollTo({ top: 0 })
    }
    e.preventDefault()
    open(to)
  }
  return <a href={url} onClick={go} {...rest} />
}
