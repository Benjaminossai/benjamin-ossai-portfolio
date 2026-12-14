import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { CONTACT } from '../data/site.js'

const LINKS = [
  { to: { pathname: '/', hash: '#about' }, label: 'About' },
  { to: { pathname: '/', hash: '#skills' }, label: 'Skills' },
  { to: { pathname: '/', hash: '#projects' }, label: 'Projects' },
  { to: '/dashboards', label: 'Dashboards', route: true },
  { to: { pathname: '/', hash: '#resume' }, label: 'Resume' },
  { to: { pathname: '/', hash: '#contact' }, label: 'Contact' },
]

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') } catch { return null }
  })
  const dark = theme ? theme === 'dark' : typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  const toggle = () => {
    const next = dark ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch { /* storage unavailable */ }
  }
  return { dark, toggle }
}

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  const { dark, toggle } = useTheme()

  useEffect(() => {
    setOpen(false)
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <header className="top">
        <nav className="wrap nav" aria-label="Primary">
          <Link to="/" className="brand">B. Ossai</Link>
          <div className={'links' + (open ? ' open' : '')}>
            {LINKS.map((l) =>
              l.route ? (
                <NavLink key={l.label} to={l.to} className={({ isActive }) => (isActive ? 'on' : '')}>{l.label}</NavLink>
              ) : (
                <Link key={l.label} to={l.to}>{l.label}</Link>
              ),
            )}
          </div>
          <button className="icon-btn theme" onClick={toggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </header>
      {children}
      <footer>
        <div className="wrap">
          © 2026 {CONTACT.name}. Projects use simulated data unless labelled otherwise. Datasets are samples, not live business data.
        </div>
      </footer>
    </>
  )
}
