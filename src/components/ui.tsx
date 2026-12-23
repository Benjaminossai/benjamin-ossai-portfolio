import { useEffect, useState, type ReactNode } from 'react'
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react'
import { EMBED } from '../lib/router'
import { SITE } from '../data/site'

const base = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-[1.02rem] font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[.98]'
export const btn = {
  solid: `${base} bg-ink text-on-ink hover:bg-data`,
  line: `${base} border border-line bg-transparent hover:border-ink`,
}

export function Ext({ href, children, className = 'textlink' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 ${className}`}>
      {children}<ArrowUpRight size={17} aria-hidden /><span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}

export function CvButton({ kind = 'line', className = '' }: { kind?: keyof typeof btn; className?: string }) {
  if (EMBED) return <a href="#cv" className={`${btn[kind]} ${className}`}>View my CV</a>
  return <a href={SITE.cv} download className={`${btn[kind]} ${className}`}><Download size={18} aria-hidden />Download my CV</a>
}

export function WorkbookButton({ w, className = '' }: { w: { file: string; size: string }; className?: string }) {
  return <a href={w.file} download className={`${btn.solid} ${className}`}><Download size={18} aria-hidden />Download Excel workbook<span className="font-normal opacity-70">{w.size}</span></a>
}

export function CopyEmail() {
  const [state, set] = useState<'idle' | 'done' | 'error'>('idle')
  useEffect(() => {
    if (state === 'idle') return
    const t = setTimeout(() => set('idle'), 2500)
    return () => clearTimeout(t)
  }, [state])
  return (
    <button type="button" className={btn.line} onClick={() => {
      try { navigator.clipboard.writeText(SITE.email).then(() => set('done'), () => set('error')) } catch { set('error') }
    }}>
      {state === 'done' ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
      <span aria-live="polite">{state === 'done' ? 'Email copied' : state === 'error' ? 'Select the address to copy' : 'Copy email address'}</span>
    </button>
  )
}

/** Row of mutually exclusive choices. */
export function Segmented<T extends string>({ label, options, value, onChange }: { label: string; options: readonly (readonly [T, string])[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex max-w-full flex-wrap gap-1 rounded-[22px] border border-line p-1">
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}
          className={`min-h-9 rounded-full px-3.5 text-[.94rem] transition-colors ${v === value ? 'bg-ink font-medium text-on-ink' : 'text-soft hover:text-ink'}`}>{text}</button>
      ))}
    </div>
  )
}
