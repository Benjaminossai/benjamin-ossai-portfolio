import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import CityMartExplorer from '../components/CityMartExplorer'
import Heatmap from '../components/Heatmap'
import MarginLab from '../components/MarginLab'
import Shot from '../components/Shot'
import SwiftExplorer from '../components/SwiftExplorer'
import BreakdownExplorer from '../components/BreakdownExplorer'
import { Ext, WorkbookButton, btn } from '../components/ui'
import { PROJECTS } from '../data/projects'
import { Link } from '../lib/router'

const TOC = [['overview', 'Overview'], ['problem', 'Business problem'], ['objectives', 'Objectives'], ['dataset', 'Dataset'], ['preparation', 'Preparation'], ['method', 'Method'], ['tools', 'Tools and techniques'], ['dashboard', 'Dashboard'], ['findings', 'Key findings'], ['recommendations', 'Recommendations'], ['learned', 'What I learned']] as const

function Section({ id, title, children }: { id: string; title?: string; children: ReactNode }) {
  return <section id={id} className="border-t border-line py-10 first:border-0 first:pt-0"><h2 className="mb-5 text-[clamp(1.8rem,3vw,2.4rem)]">{title ?? TOC.find(t => t[0] === id)![1]}</h2>{children}</section>
}
const List = ({ items }: { items: string[] }) => <ul className="max-w-[66ch] list-disc space-y-2.5 pl-5 text-[1.07rem] marker:text-data">{items.map(i => <li key={i} className="pl-1">{i}</li>)}</ul>
const Text = ({ items }: { items: string[] }) => <div className="max-w-[66ch] space-y-4 text-[1.07rem]">{items.map(i => <p key={i}>{i}</p>)}</div>

export default function CaseStudy({ slug }: { slug: string }) {
  const i = PROJECTS.findIndex(p => p.slug === slug)
  const p = PROJECTS[i], next = PROJECTS[(i + 1) % PROJECTS.length]
  const [active, setActive] = useState<string>('overview')

  useEffect(() => {
    const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-15% 0px -75%' })
    TOC.forEach(([id]) => { const el = document.getElementById(id); if (el) spy.observe(el) })
    return () => spy.disconnect()
  }, [slug])
  const meter = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const move = () => { const max = document.documentElement.scrollHeight - innerHeight; if (meter.current) meter.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})` }
    move(); addEventListener('scroll', move, { passive: true })
    return () => removeEventListener('scroll', move)
  }, [])
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView()

  return (
    <article className="page-in">
      <div aria-hidden className="fixed inset-x-0 top-0 z-50 h-1"><div ref={meter} className="h-full origin-left scale-x-0 bg-coral" /></div>
      <header data-band className="relative -mt-16 overflow-hidden bg-brand pt-16 text-white">
        <div aria-hidden className="absolute inset-0 opacity-[.16] [background-image:radial-gradient(#fff_2.2px,transparent_2.6px)] [background-size:26px_26px] [mask-image:linear-gradient(100deg,transparent_40%,#000)]" />
        <div className="wrap relative pb-14 pt-8">
          <Link to="/#projects" className="inline-flex min-h-11 items-center gap-2 text-white/85 transition-colors hover:text-white"><ArrowLeft size={18} aria-hidden />All projects</Link>
          <h1 className="mt-6 max-w-[16ch] text-[clamp(2.6rem,7vw,6rem)] leading-[.96]">{p.finding}</h1>
          <p className="mt-7 max-w-[56ch] text-[1.2rem] text-white/85">{p.title}. {p.period}. {p.workbook ? 'Fictional company, simulated data, built with AI assistance.' : 'Practice project with simulated data.'}</p>
          <div className="mt-8">{p.workbook ? <WorkbookButton w={p.workbook} className="!bg-white !text-night hover:!bg-white/85" /> : <Ext href={p.sheet} className={`${btn.solid} !bg-white !text-night hover:!bg-white/85`}>View original project</Ext>}</div>
          <dl className="mt-14 grid grid-cols-2 gap-y-7 border-t border-white/40 pt-7 md:grid-cols-4">
            {p.facts.map(([k, v]) => <div key={k}><dt className="text-white/80">{k}</dt><dd className="text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-none tracking-tight">{v}</dd></div>)}
          </dl>
        </div>
      </header>

      <div className="wrap grid gap-x-14 pb-24 pt-16 lg:grid-cols-[12.5rem_minmax(0,1fr)]">
        <nav aria-label="Case study sections" className="hidden lg:block">
          <ul className="sticky top-24 space-y-0.5 text-[.97rem]">
            {TOC.map(([id, name]) => [id, id === 'learned' && p.workbook ? 'What it teaches' : name] as const).map(([id, t]) => <li key={id}><button type="button" onClick={() => jump(id)} aria-current={active === id || undefined} className={`w-full py-1.5 text-left transition-colors hover:text-ink ${active === id ? 'font-semibold text-ink' : 'text-soft'}`}>{t}</button></li>)}
          </ul>
        </nav>

        <div className="min-w-0">
          {p.workbook && <div className="mb-14"><Shot {...p.shots[0]} caption="The dashboard with every filter open. Select the picture to enlarge it." /></div>}
          <Section id="overview"><Text items={p.overview} /></Section>
          <Section id="problem"><Text items={p.problem} /></Section>
          <Section id="objectives"><List items={p.objectives} /></Section>
          <Section id="dataset">
            <Text items={p.dataset} />
            <dl className="mt-6 border-t border-line">{p.columns.map(([k, v]) => <div key={k} className="grid gap-x-6 border-b border-line py-3.5 sm:grid-cols-[9rem_1fr]"><dt className="font-semibold">{k}</dt><dd className="text-soft">{v}</dd></div>)}</dl>
          </Section>
          <Section id="preparation"><List items={p.preparation} /></Section>
          <Section id="method">
            <ol className="grid gap-x-5 gap-y-6 sm:grid-cols-2 xl:grid-cols-5">
              {p.method.map(m => <li key={m.step} className="border-t-2 border-data pt-3"><h3 className="text-lg">{m.step}</h3><p className="mt-1 text-[.98rem] leading-snug text-soft">{m.detail}</p></li>)}
            </ol>
          </Section>
          <Section id="tools">
            <p className="mb-5 text-[1.07rem]">{p.workbook ? 'Built as a Microsoft Excel workbook with no macros.' : 'Built in Google Sheets.'}</p>
            <dl className="border-t border-line">{p.techniques.map(([k, v]) => <div key={k} className="grid gap-x-6 border-b border-line py-3.5 sm:grid-cols-[14rem_1fr]"><dt className="font-semibold">{k}</dt><dd className="text-soft">{v}</dd></div>)}</dl>
          </Section>
          <Section id="dashboard">
            {p.workbook ? <>
              <Text items={['The dashboard is the first sheet in the workbook. ' + p.workbook.measures[0], ...p.workbook.measures.slice(1)]} />
              <dl className="my-7 border-y border-line"><div className="grid gap-x-6 py-4 sm:grid-cols-[9rem_1fr]"><dt className="font-semibold">Controls</dt><dd className="text-soft">{p.workbook.controls}. Every card, chart and summary sentence is a live formula on the data.</dd></div></dl>
              <WorkbookButton w={p.workbook} />
              <h3 className="mb-4 mt-12 text-[1.5rem]">Explore the main results here</h3>
              <BreakdownExplorer slug={slug} />
              <h3 className="mb-4 mt-12 text-[1.5rem]">What a filter changes</h3>
              <Shot {...p.shots[1]} />
            </> : <>
            <p className="mb-6 max-w-[66ch] text-[1.07rem]">{slug === 'swift-dispatch' ? 'This version is rebuilt for the web from the 508 orders in the workbook. Use the filters, or select a bar.' : 'This version is rebuilt for the web from the workbook’s summary tables.'} Screenshots of the original follow.</p>
            {slug === 'swift-dispatch' ? <SwiftExplorer /> : <CityMartExplorer />}
            <div className="card mt-4 p-5 sm:p-8">
              <h3 className="mb-6 text-[1.35rem]">{slug === 'swift-dispatch' ? 'Where and when deliveries slip' : 'Change a margin and watch the profit'}</h3>
              {slug === 'swift-dispatch' ? <Heatmap /> : <MarginLab />}
            </div>
            <div className="mt-8 space-y-8">
              {p.shots.map(s => (
                <Shot key={s.src} {...s} />
              ))}
            </div>
            </>}
          </Section>
          <Section id="findings">
            <div className="border-t border-ink">
              {p.findings.map(f => (
                <div key={f.title} className="grid gap-x-8 gap-y-1 border-b border-line py-6 sm:grid-cols-[11rem_1fr]">
                  <p className="text-[2.3rem] font-semibold leading-none tracking-tight text-data">{f.figure}</p>
                  <div><h3 className="text-xl">{f.title}</h3><p className="mt-1.5 max-w-[56ch] text-[1.04rem] text-soft">{f.detail}</p></div>
                </div>
              ))}
            </div>
          </Section>
          <Section id="recommendations">
            <div className={`grid gap-4 ${p.recommendations.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
              {p.recommendations.map(r => <div key={r.action} className="rounded-2xl bg-panel p-6"><h3 className="text-xl">{r.action}</h3><p className="mt-2 text-[1.04rem] text-soft">{r.because}</p></div>)}
            </div>
            <h3 className="mb-3 mt-9 text-xl">Limits of this analysis</h3>
            <List items={p.limits} />
          </Section>
          <Section id="learned" title={p.workbook && 'What it teaches'}><List items={p.learned} /></Section>
        </div>
      </div>

      <Link to={`/projects/${next.slug}`} className="group block border-t border-line bg-panel">
        <div className="wrap flex items-center justify-between gap-6 py-12">
          <div><p className="text-soft">Next case study</p><p className="mt-1 text-[clamp(1.5rem,3.5vw,2.3rem)] font-semibold leading-tight tracking-tight">{next.short}</p></div>
          <ArrowRight size={34} aria-hidden className="shrink-0 transition-transform group-hover:translate-x-2" />
        </div>
      </Link>
    </article>
  )
}
