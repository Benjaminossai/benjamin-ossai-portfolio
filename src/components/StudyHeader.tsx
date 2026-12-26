import { ArrowDown, ArrowLeft } from 'lucide-react'
import { workbook, type Project } from '../data/projects'
import { Link } from '../lib/router'
import { warm } from '../lib/turn'
import DotWave from './DotWave'
import Rise from './Rise'
import { Ext, WorkbookButton, btn } from './ui'

/** Top of a case study. Kept apart from the charts, so it shows at once while they load. */
export default function StudyHeader({ p }: { p: Project }) {
  return (
  <header data-band data-study={p.slug} className="relative -mt-16 overflow-hidden bg-brand pt-16 text-white">
    <DotWave className="opacity-[.18] [mask-image:linear-gradient(100deg,transparent_40%,#000)]" />
    <div className="wrap relative pb-14 pt-8">
      <Link to="/#projects" className="inline-flex min-h-11 items-center gap-2 text-white/85 transition-colors hover:text-white"><ArrowLeft size={18} aria-hidden />All projects</Link>
      <h1 className={`mt-6 max-w-[16ch] text-[clamp(2.6rem,7vw,6rem)] leading-[.96] ${warm.turned ? 'rise-now' : ''}`}>{warm.turned ? <Rise>{p.finding}</Rise> : p.finding}</h1>
      <p className="mt-7 max-w-[56ch] text-[1.2rem] text-white/85">{p.title}. {p.period}. {p.source}</p>
      {p.periodNote && <p className="mt-2 max-w-[64ch] text-[1.02rem] text-white/80">{p.periodNote}</p>}
      <div className="mt-8 flex flex-wrap gap-3"><WorkbookButton href={workbook(p)} className="!bg-white !text-night hover:!bg-white/85" />{p.sheet ? <Ext href={p.sheet} className={`${btn.line} !border-white/50 hover:!border-white`}>Open the live dashboard</Ext> : <button type="button" onClick={() => document.getElementById('dashboard')?.scrollIntoView()} className={`${btn.line} !border-white/50 hover:!border-white`}>Try the interactive version<ArrowDown size={18} aria-hidden /></button>}</div>
      <dl className="mt-14 grid grid-cols-2 gap-y-7 border-t border-white/40 pt-7 md:grid-cols-4">
        {p.facts.map(([k, v]) => <div key={k}><dt className="text-white/80">{k}</dt><dd className="text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-none tracking-tight">{v}</dd></div>)}
      </dl>
    </div>
  </header>
  )
}
