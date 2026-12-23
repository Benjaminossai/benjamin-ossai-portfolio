import { useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import CityMartExplorer from '../components/CityMartExplorer'
import SwiftExplorer from '../components/SwiftExplorer'
import { Ext, btn } from '../components/ui'
import { PROJECTS } from '../data/projects'
import { Link } from '../lib/router'

const TOC = [['overview', 'Overview'], ['problem', 'Business problem'], ['objectives', 'Objectives'], ['dataset', 'Dataset'], ['preparation', 'Preparation'], ['method', 'Method'], ['tools', 'Tools and techniques'], ['dashboard', 'Dashboard'], ['findings', 'Key findings'], ['recommendations', 'Recommendations'], ['learned', 'What I learned']] as const

function Section({ id, children }: { id: string; children: ReactNode }) {
  return <section id={id} className="border-t border-line py-10 first:border-0 first:pt-0"><h2 className="mb-4 text-[1.75rem]">{TOC.find(t => t[0] === id)![1]}</h2>{children}</section>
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
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView()

  return (
    <article className="page-in">
      <header className="wrap pb-12 pt-8">
        <Link to="/#projects" className="inline-flex min-h-11 items-center gap-2 text-soft transition-colors hover:text-ink"><ArrowLeft size={18} aria-hidden />All projects</Link>
        <h1 className="mt-5 max-w-[21ch] text-[clamp(2.2rem,5.4vw,3.9rem)]">{p.finding}</h1>
        <p className="mt-6 max-w-[60ch] text-xl text-soft">{p.title}. {p.period}.</p>
        <p className="mt-2 text-soft">Practice project with simulated data</p>
        <div className="mt-7"><Ext href={p.sheet} className={btn.solid}>View original project</Ext></div>
        <dl className="mt-12 grid grid-cols-2 border-t border-ink md:grid-cols-4">
          {p.facts.map(([k, v]) => <div key={k} className="border-b border-line py-5 pr-4"><dt className="text-soft">{k}</dt><dd className="text-[clamp(1.8rem,4vw,2.7rem)] font-semibold leading-tight tracking-tight">{v}</dd></div>)}
        </dl>
      </header>

      <div className="wrap grid gap-x-14 pb-20 lg:grid-cols-[12.5rem_minmax(0,1fr)]">
        <nav aria-label="Case study sections" className="hidden lg:block">
          <ul className="sticky top-24 space-y-0.5 text-[.97rem]">
            {TOC.map(([id, t]) => <li key={id}><button type="button" onClick={() => jump(id)} aria-current={active === id || undefined} className={`w-full py-1.5 text-left transition-colors hover:text-ink ${active === id ? 'font-semibold text-ink' : 'text-soft'}`}>{t}</button></li>)}
          </ul>
        </nav>

        <div>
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
            <p className="mb-5 text-[1.07rem]">Built in Google Sheets.</p>
            <dl className="border-t border-line">{p.techniques.map(([k, v]) => <div key={k} className="grid gap-x-6 border-b border-line py-3.5 sm:grid-cols-[14rem_1fr]"><dt className="font-semibold">{k}</dt><dd className="text-soft">{v}</dd></div>)}</dl>
          </Section>
          <Section id="dashboard">
            <p className="mb-6 max-w-[66ch] text-[1.07rem]">{slug === 'swift-dispatch' ? 'This version is rebuilt for the web from the 508 orders in the workbook. Use the filters, or select a bar.' : 'This version is rebuilt for the web from the workbook’s summary tables.'} Screenshots of the original follow.</p>
            {slug === 'swift-dispatch' ? <SwiftExplorer /> : <CityMartExplorer />}
            <div className="mt-8 space-y-8">
              {p.shots.map(s => (
                <figure key={s.src}>
                  <img src={s.src} alt={s.alt} width={s.size[0]} height={s.size[1]} loading="lazy" className="h-auto w-full rounded-xl border border-line bg-white" />
                  <figcaption className="mt-3 max-w-[66ch] text-[.97rem] text-soft">{s.caption}</figcaption>
                </figure>
              ))}
            </div>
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
          <Section id="learned"><List items={p.learned} /></Section>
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
