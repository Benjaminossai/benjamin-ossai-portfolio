import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Copy, Download, MessageCircleQuestion, Search, SunMoon } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { NAV, SITE } from '../data/site'
import { QUESTIONS } from '../lib/questions'
import { navigate } from '../lib/router'
import { askEvent } from './AskData'

interface Item { label: string; hint: string; icon: typeof Search; run: () => void }

/** Search and shortcuts for the whole site. Opens with Ctrl K, Cmd K or the header button. */
export default function CommandPalette({ open, onClose, toggleTheme }: { open: boolean; onClose: () => void; toggleTheme: () => void }) {
  const box = useRef<HTMLDialogElement>(null), list = useRef<HTMLDivElement>(null)
  const [text, setText] = useState(''), [at, setAt] = useState(0)
  useEffect(() => { if (open) { setText(''); setAt(0); box.current?.showModal() } else box.current?.close() }, [open])
  const items = useMemo<Item[]>(() => [
    ...PROJECTS.map(p => ({ label: p.short, hint: 'Case study', icon: ArrowRight, run: () => navigate(`/projects/${p.slug}`) })),
    ...NAV.map(([t, to]) => ({ label: t, hint: 'Go to', icon: ArrowRight, run: () => navigate(to) })),
    ...QUESTIONS.map((q, i) => ({ label: q.q, hint: q.from, icon: MessageCircleQuestion, run: () => { navigate('/#ask'); setTimeout(() => askEvent(i), 80) } })),
    { label: 'Download my CV', hint: 'PDF', icon: Download, run: () => { const a = document.createElement('a'); a.href = SITE.cv; a.download = ''; a.click() } },
    { label: 'Copy email address', hint: SITE.email, icon: Copy, run: () => { navigator.clipboard?.writeText(SITE.email).catch(() => {}) } },
    { label: 'Switch light or dark theme', hint: 'Theme', icon: SunMoon, run: toggleTheme },
  ], [toggleTheme])
  const found = items.filter(i => text.toLowerCase().split(' ').every(w => (i.label + ' ' + i.hint).toLowerCase().includes(w)))
  const go = (i?: Item) => { if (!i) return; onClose(); setTimeout(i.run, 20) }
  useEffect(() => { list.current?.children[at]?.scrollIntoView({ block: 'nearest' }) }, [at])

  return (
    <dialog ref={box} onClose={onClose} onClick={e => e.target === box.current && onClose()} aria-label="Search the site" className="mx-auto mt-[12vh] w-[min(94vw,620px)] overflow-hidden rounded-3xl border border-line bg-raise p-0 text-ink shadow-2xl">
      <div className="flex items-center gap-3 border-b border-line px-5">
        <Search size={20} aria-hidden className="text-soft" />
        <input autoFocus value={text} onChange={e => { setText(e.target.value); setAt(0) }} placeholder="Search, or ask about the data" aria-label="Search" role="combobox" aria-expanded aria-controls="palette-list" aria-activedescendant={found[at] ? `cmd-${at}` : undefined}
          onKeyDown={e => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setAt(a => (a + (e.key === 'ArrowDown' ? 1 : found.length - 1)) % Math.max(1, found.length)) }
            if (e.key === 'Enter') { e.preventDefault(); go(found[at]) }
          }} className="h-16 w-full bg-transparent text-[1.1rem] outline-none placeholder:text-soft" />
      </div>
      <div ref={list} id="palette-list" role="listbox" aria-label="Results" className="max-h-[52vh] overflow-y-auto p-2">
        {found.map((i, n) => (
          <div key={i.label} id={`cmd-${n}`} role="option" aria-selected={n === at} onPointerMove={() => setAt(n)} onClick={() => go(i)} className={`flex cursor-pointer items-center gap-3.5 rounded-xl px-4 py-3 ${n === at ? 'bg-panel' : ''}`}>
            <i.icon size={18} aria-hidden className="shrink-0 text-data" /><span className="flex-1">{i.label}</span><span className="hidden text-[.92rem] text-soft sm:block">{i.hint}</span>
          </div>
        ))}
      </div>
      {!found.length && <p className="px-6 pb-7 text-soft">Nothing matches “{text}”. Try “zone”, “store” or “CV”.</p>}
    </dialog>
  )
}
