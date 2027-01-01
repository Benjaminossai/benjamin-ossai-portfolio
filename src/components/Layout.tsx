import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { Menu, Moon, Search, Sun, X } from 'lucide-react'
import { Link } from '../lib/router'
import { NAV, SITE } from '../data/site'
import { turnTheme } from '../lib/turn'
import CommandPalette from './CommandPalette'
import { Ext } from './ui'

function useTheme() {
  const [theme, set] = useState(() => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'))
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  const toggle = useCallback((e?: { clientX: number; clientY: number }) => turnTheme(() => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch { /* private mode: applies to this visit only */ }
    set(next)
  }, e?.clientX || undefined, e?.clientY || undefined), [])
  return [theme, toggle] as const
}

/** True while a dark or coloured band (marked data-band) sits behind the header. */
function useOverBand(path: string) {
  const [over, set] = useState(false)
  useEffect(() => {
    const check = () => { const b = document.querySelector('[data-band]')?.getBoundingClientRect(); set(!!b && b.bottom > 64) }
    check()
    const late = setTimeout(check, 250)
    addEventListener('scroll', check, { passive: true })
    const seen = new MutationObserver(check)
    seen.observe(document.getElementById('main')!, { childList: true, subtree: false })
    return () => { clearTimeout(late); removeEventListener('scroll', check); seen.disconnect() }
  }, [path])
  return over
}

/** The section of the home page now being read, for the navigation. */
function useSection(path: string) {
  const [id, set] = useState('')
  useEffect(() => {
    if (path !== '/') return set('')
    const check = () => set([...document.querySelectorAll<HTMLElement>('#main section[id]')].filter(s => s.getBoundingClientRect().top <= innerHeight * .4).pop()?.id ?? '')
    check()
    addEventListener('scroll', check, { passive: true })
    return () => removeEventListener('scroll', check)
  }, [path])
  return id
}

export default function Layout({ children, path }: { children: ReactNode; path: string }) {
  const [theme, toggle] = useTheme()
  const [open, setOpen] = useState(false), [find, setFind] = useState(false)
  const over = useOverBand(path) && !open, section = useSection(path)
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setFind(f => !f) }
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [])
  const icon = `grid size-11 place-items-center rounded-full transition-colors ${over ? 'hover:bg-white/15' : 'hover:bg-panel'}`

  return (
    <div id="home" className="flex min-h-dvh flex-col">
      <a href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only z-50 rounded-full bg-ink px-5 py-3 text-on-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-3">Skip to content</a>
      <header className={`sticky top-0 z-40 transition-[background-color,box-shadow,color] duration-300 ${over ? 'text-white' : `shadow-[0_1px_0_var(--line)] ${open ? 'bg-bg' : 'bg-bg/95 backdrop-blur-lg'}`}`}>
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link to="/" onClick={() => setOpen(false)} className="py-2 text-[1.12rem] font-bold tracking-tight">Benjamin Ossai</Link>
          <div className="flex items-center gap-1">
            <nav aria-label="Main" className="mr-2 hidden gap-0.5 lg:flex">
              {NAV.map(([t, to]) => <Link key={t} to={to} aria-current={to === `/#${section}` ? 'true' : undefined} className={`navlink px-3.5 py-2.5 text-[.98rem] font-medium transition-colors ${over ? 'text-white/85 hover:text-white' : 'text-soft hover:text-ink aria-[current]:text-ink'}`}>{t}</Link>)}
            </nav>
            <button type="button" onClick={() => setFind(true)} aria-keyshortcuts="Control+K Meta+K" className={`flex h-11 items-center gap-2 rounded-full px-3 transition-colors lg:mr-1 lg:border lg:px-4 ${over ? 'border-white/35 hover:bg-white/15' : 'border-line hover:border-ink'}`}>
              <Search size={18} aria-hidden /><span className="sr-only text-[.95rem] lg:not-sr-only">Search</span><kbd aria-hidden className="hidden font-sans text-[.85rem] opacity-65 lg:block">Ctrl K</kbd>
            </button>
            <button type="button" className={icon} onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={20} aria-hidden /> : <Moon size={20} aria-hidden />}</button>
            <button type="button" className={`${icon} lg:hidden`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}</button>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="wrap swap absolute inset-x-0 top-full border-b border-line bg-bg pb-6 pt-2 text-ink shadow-xl lg:hidden">
            {NAV.map(([t, to]) => <Link key={t} to={to} onClick={() => setOpen(false)} className="block border-b border-line py-4 text-[1.6rem] font-semibold tracking-tight transition-colors last:border-0 active:text-data">{t}</Link>)}
          </nav>
        )}
      </header>
      <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <footer className="border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-[.96rem] text-soft">
          <p>© {new Date().getFullYear()} {SITE.name}. CityMart, Swift Dispatch and the SQL practice use simulated data. Food prices come from NBS.</p>
          <div className="flex gap-6"><Ext href={SITE.linkedin}>LinkedIn</Ext><Ext href={SITE.github}>GitHub</Ext></div>
        </div>
      </footer>
      <CommandPalette open={find} onClose={() => setFind(false)} toggleTheme={() => toggle()} />
    </div>
  )
}
