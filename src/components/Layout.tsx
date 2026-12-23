import { useEffect, useState, type ReactNode } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Link } from '../lib/router'
import { NAV, SITE } from '../data/site'
import { Ext } from './ui'

function useTheme() {
  const [theme, set] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101113' : '#ffffff')
  }, [theme])
  return [theme, () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try { localStorage.setItem('theme', next) } catch { /* private mode: applies to this visit only */ }
    set(next)
  }] as const
}

export default function Layout({ children }: { children: ReactNode }) {
  const [theme, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open])
  const icon = 'grid size-11 place-items-center rounded-full transition-colors hover:bg-panel'

  return (
    <div id="home" className="flex min-h-dvh flex-col">
      <a href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only z-50 rounded-full bg-ink px-5 py-3 text-on-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-3">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-line bg-bg">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link to="/" onClick={() => setOpen(false)} className="py-2 text-[1.06rem] font-semibold tracking-tight">Benjamin Ossai</Link>
          <div className="flex items-center gap-1">
            <nav aria-label="Main" className="mr-3 hidden gap-1 md:flex">
              {NAV.map(([t, to]) => <Link key={t} to={to} className="rounded-full px-3.5 py-2.5 text-[.97rem] text-soft transition-colors hover:text-ink">{t}</Link>)}
            </nav>
            <button type="button" className={icon} onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
              {theme === 'dark' ? <Sun size={20} aria-hidden /> : <Moon size={20} aria-hidden />}
            </button>
            <button type="button" className={`${icon} md:hidden`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
              {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="wrap absolute inset-x-0 top-full border-b border-line bg-bg pb-5 pt-2 shadow-xl md:hidden">
            {NAV.map(([t, to]) => <Link key={t} to={to} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 text-xl font-medium last:border-0">{t}</Link>)}
          </nav>
        )}
      </header>
      <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <footer className="border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-[.95rem] text-soft">
          <p>© {new Date().getFullYear()} {SITE.name}. Projects use simulated practice data.</p>
          <div className="flex gap-6"><Ext href={SITE.linkedin}>LinkedIn</Ext><Ext href={SITE.github}>GitHub</Ext></div>
        </div>
      </footer>
    </div>
  )
}
