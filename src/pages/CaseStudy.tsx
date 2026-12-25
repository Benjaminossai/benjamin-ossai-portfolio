import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, Copy, FileSpreadsheet, Images, LayoutDashboard, type LucideIcon } from 'lucide-react'
import BasketLab from '../components/BasketLab'
import CityMartExplorer from '../components/CityMartExplorer'
import FoodExplorer from '../components/FoodExplorer'
import Heatmap from '../components/Heatmap'
import MarginLab from '../components/MarginLab'
import Results from '../components/Results'
import Shot from '../components/Shot'
import SwiftExplorer from '../components/SwiftExplorer'
import { Ext, WorkbookButton, btn } from '../components/ui'
import { PROJECTS, ownCopy, workbook } from '../data/projects'
import { Link } from '../lib/router'

const TOC = [['summary', 'Executive summary'], ['evidence', 'See the work'], ['overview', 'Overview'], ['problem', 'Business problem'], ['objectives', 'Objectives'], ['dataset', 'Dataset'], ['preparation', 'Preparation'], ['method', 'Method'], ['tools', 'Technical toolkit'], ['measures', 'How it is measured'], ['dashboard', 'Dashboard'], ['findings', 'Key findings'], ['results', 'Results in detail'], ['questions', 'Questions answered'], ['recommendations', 'Recommendations'], ['checks', 'Accuracy checks'], ['learned', 'Key takeaways']] as const

/** The interactive version on each case study: introduction, dashboard, and a second tool with its title. */
const TOOLS: Record<string, { intro: string; main: ReactNode; title: string; extra: ReactNode }> = {
  'citymart': { intro: 'This version is rebuilt for the web from the workbook’s summary tables.', main: <CityMartExplorer />, title: 'Change a margin and watch the profit', extra: <MarginLab /> },
  'swift-dispatch': { intro: 'This version is rebuilt for the web from the 508 orders in the workbook. Use the filters, or select a bar.', main: <SwiftExplorer />, title: 'Where and when deliveries slip', extra: <Heatmap /> },
  'food-prices': { intro: 'This version is rebuilt for the web from the same NBS prices. Use the filters, or select a food or a zone.', main: <FoodExplorer />, title: 'Build a basket and see what each zone pays', extra: <BasketLab /> },
}

function Section({ id, title, children }: { id: string; title?: string; children: ReactNode }) {
  return <section id={id} className="border-t border-line py-10 first:border-0 first:pt-0"><h2 className="mb-5 text-[clamp(1.8rem,3vw,2.4rem)]">{title ?? TOC.find(t => t[0] === id)![1]}</h2>{children}</section>
}
const List = ({ items }: { items: string[] }) => <ul className="max-w-[66ch] list-disc space-y-2.5 pl-5 text-[1.07rem] marker:text-data">{items.map(i => <li key={i} className="pl-1">{i}</li>)}</ul>
const Text = ({ items }: { items: string[] }) => <div className="max-w-[66ch] space-y-4 text-[1.07rem]">{items.map(i => <p key={i}>{i}</p>)}</div>

const Point = ({ term, children }: { term: string; children: ReactNode }) => <div><dt className="text-soft">{term}</dt><dd className="mt-1.5 text-[1.16rem] font-medium leading-snug">{children}</dd></div>
function Proof({ icon: Icon, title, text, kind, children }: { icon: LucideIcon; title: string; text: string; kind: string; children: ReactNode }) {
  return (
    <li className="card flex flex-col p-6">
      <span aria-hidden className="grid size-11 place-items-center rounded-[13px] bg-panel"><Icon size={20} strokeWidth={1.75} /></span>
      <h3 className="mt-5 text-[1.3rem]">{title}</h3>
      <p className="mt-1.5 text-[.95rem] font-medium text-data">{kind}</p>
      <p className="mb-5 mt-3 text-soft">{text}</p>
      <div className="mt-auto">{children}</div>
    </li>
  )
}

export default function CaseStudy({ slug }: { slug: string }) {
  const i = PROJECTS.findIndex(p => p.slug === slug)
  const p = PROJECTS[i], next = PROJECTS[(i + 1) % PROJECTS.length]
  const [active, setActive] = useState<string>('summary')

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
        <div aria-hidden className="absolute inset-0 opacity-[.16] dots [mask-image:linear-gradient(100deg,transparent_40%,#000)]" />
        <div className="wrap relative pb-14 pt-8">
          <Link to="/#projects" className="inline-flex min-h-11 items-center gap-2 text-white/85 transition-colors hover:text-white"><ArrowLeft size={18} aria-hidden />All projects</Link>
          <h1 className="mt-6 max-w-[16ch] text-[clamp(2.6rem,7vw,6rem)] leading-[.96]">{p.finding}</h1>
          <p className="mt-7 max-w-[56ch] text-[1.2rem] text-white/85">{p.title}. {p.period}. {p.source}</p>
          {p.periodNote && <p className="mt-2 max-w-[64ch] text-[1.02rem] text-white/80">{p.periodNote}</p>}
          <div className="mt-8 flex flex-wrap gap-3"><WorkbookButton href={workbook(p)} className="!bg-white !text-night hover:!bg-white/85" />{p.sheet ? <Ext href={p.sheet} className={`${btn.line} !border-white/50 hover:!border-white`}>Open the live dashboard</Ext> : <button type="button" onClick={() => jump('dashboard')} className={`${btn.line} !border-white/50 hover:!border-white`}>Try the interactive version<ArrowDown size={18} aria-hidden /></button>}</div>
          <dl className="mt-14 grid grid-cols-2 gap-y-7 border-t border-white/40 pt-7 md:grid-cols-4">
            {p.facts.map(([k, v]) => <div key={k}><dt className="text-white/80">{k}</dt><dd className="text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-none tracking-tight">{v}</dd></div>)}
          </dl>
        </div>
      </header>

      <div className="wrap grid gap-x-14 pb-24 pt-16 lg:grid-cols-[12.5rem_minmax(0,1fr)]">
        <nav aria-label="Case study sections" className="hidden lg:block">
          <ul className="sticky top-24 border-l border-line text-[.97rem]">
            {TOC.map(([id, t]) => <li key={id}><button type="button" onClick={() => jump(id)} aria-current={active === id || undefined} className={`-ml-px w-full border-l-2 py-1.5 pl-4 text-left transition-colors duration-300 hover:text-ink ${active === id ? 'border-data font-semibold text-ink' : 'border-transparent text-soft'}`}>{t}</button></li>)}
          </ul>
        </nav>

        <div className="min-w-0">
          <Section id="summary">
            <dl className="grid gap-x-12 gap-y-8 rounded-[26px] bg-panel p-7 sm:p-9 md:grid-cols-2">
              <Point term="Business problem">{p.brief.problem}</Point>
              <div><dt className="text-soft">Tools used</dt><dd><ul className="mt-2.5 flex flex-wrap gap-2">{[p.builtIn, ...p.techniques.map(t => t[0])].map(t => <li key={t} className="rounded-lg bg-raise px-3 py-1.5 text-[.96rem] font-medium">{t}</li>)}</ul></dd></div>
              <Point term="Most important discovery">{p.brief.discovery}</Point>
              <Point term="Business value">{p.brief.value}</Point>
            </dl>
          </Section>
          <Section id="evidence">
            <p className="mb-6 max-w-[66ch] text-[1.07rem]">Everything on this page comes from one workbook. You can open it, download it or look at pictures of it.</p>
            <ul className="grid gap-4 lg:grid-cols-3">
              <Proof icon={LayoutDashboard} title={p.sheet ? 'Live dashboard' : 'Interactive version'} text={p.evidence.dashboard} kind={p.sheet ? 'Opens Google Sheets in a new tab, view only' : 'Further down this page'}>
                {p.sheet ? <Ext href={p.sheet} className="textlink font-semibold">Open the dashboard</Ext> : <button type="button" onClick={() => jump('dashboard')} className="textlink inline-flex items-center gap-1.5 font-semibold">Try it<ArrowDown size={17} aria-hidden /></button>}
                {p.evidence.canCopy && <p className="mt-4 text-[.95rem] text-soft">The drop-down filters are locked in view-only mode. <a href={ownCopy(p)} target="_blank" rel="noopener noreferrer" className="textlink font-medium text-ink"><Copy size={15} aria-hidden className="mr-1 inline" />Make your own copy<span className="sr-only"> (opens in a new tab)</span></a> to use them. This needs a Google account.</p>}
              </Proof>
              <Proof icon={FileSpreadsheet} title="Excel workbook" text={p.evidence.workbook} kind="Downloads an .xlsx file">
                <a href={workbook(p)} className="textlink inline-flex items-center gap-1.5 font-semibold">Download the workbook<ArrowDown size={17} aria-hidden /></a>
              </Proof>
              <Proof icon={Images} title="Dashboard screenshots" text={p.evidence.shots} kind="Further down this page">
                <button type="button" onClick={() => jump('screenshots')} className="textlink inline-flex items-center gap-1.5 font-semibold">See the screenshots<ArrowDown size={17} aria-hidden /></button>
              </Proof>
            </ul>
          </Section>
          <Section id="overview"><Text items={p.overview} /></Section>
          <Section id="problem"><Text items={p.problem} /></Section>
          <Section id="objectives"><List items={p.objectives} /></Section>
          <Section id="dataset">
            <Text items={p.dataset} />
            <dl className="mt-6 border-t border-line">{p.columns.map(([k, v]) => <div key={k} className="grid gap-x-6 border-b border-line py-3.5 last:border-0 sm:grid-cols-[9rem_1fr]"><dt className="font-semibold">{k}</dt><dd className="text-soft">{v}</dd></div>)}</dl>
          </Section>
          <Section id="preparation"><List items={p.preparation} /></Section>
          <Section id="method">
            <ol className="grid gap-x-5 gap-y-6 sm:grid-cols-2 xl:grid-cols-5">
              {p.method.map(m => <li key={m.step} className="border-t-2 border-data pt-3"><h3 className="text-lg">{m.step}</h3><p className="mt-1 text-[.98rem] leading-snug text-soft">{m.detail}</p></li>)}
            </ol>
          </Section>
          <Section id="tools">
            <p className="mb-6 max-w-[66ch] text-[1.07rem]">Built in {p.builtIn}. {p.madeNote ? `${p.madeNote} ` : ''}Each skill below is shown with the job it did{p.techniques.some(t => t[2]) ? ', and with the formula from the workbook where there is one' : ' in this project'}.</p>
            <dl className="grid gap-4 md:grid-cols-2">{p.techniques.map(([k, v, code]) => (
              <div key={k} className={`card flex flex-col p-6 ${code && code.length > 90 ? 'md:col-span-2' : ''}`}>
                <dt className="text-[1.3rem] font-semibold leading-tight tracking-tight">{k}</dt><dd className="mt-1.5 text-[1.04rem] text-soft">{v}</dd>
                {code && <dd className="mt-auto pt-4"><code className="block rounded-xl bg-panel px-4 py-3 font-code text-[.86rem] leading-relaxed [overflow-wrap:anywhere]">{code}</code></dd>}
              </div>))}</dl>
          </Section>
          <Section id="measures">
            <p className="mb-5 max-w-[66ch] text-[1.07rem]">Each measure is defined once and used the same way everywhere.</p>
            <dl className="border-t border-line">{p.measures.map(([name, how, result, meaning]) => (
              <div key={name} className="grid gap-x-6 gap-y-1 border-b border-line py-4 last:border-0 sm:grid-cols-[1fr_auto]">
                <dt className="text-lg font-semibold">{name}</dt><dd className="font-semibold text-data sm:text-right">{result}</dd>
                <dd className="sm:col-span-2">{how}</dd><dd className="max-w-[62ch] text-soft sm:col-span-2">{meaning}</dd>
              </div>))}</dl>
          </Section>
          <Section id="dashboard">
            <p className="mb-6 max-w-[66ch] text-[1.07rem]">{TOOLS[slug].intro} Screenshots of the original follow.</p>
            {TOOLS[slug].main}
            <div className="card mt-4 p-5 sm:p-8">
              <h3 className="mb-6 text-[1.35rem]">{TOOLS[slug].title}</h3>
              {TOOLS[slug].extra}
            </div>
            <p className="mt-8 max-w-[66ch] text-[1.07rem]">These are pictures of the original. {p.sheet ? 'The full dashboard and the workbook are' : 'The full workbook is'} linked under <button type="button" onClick={() => jump('evidence')} className="textlink font-medium">See the work</button>.</p>
            <div id="screenshots" className="mt-8 space-y-8">
              {p.shots.map(s => (
                <Shot key={s.src} {...s} />
              ))}
            </div>
          </Section>
          <Section id="findings">
            <div className="border-t border-ink">
              {p.findings.map(f => (
                <div key={f.title} className="grid gap-x-8 gap-y-1 border-b border-line py-6 last:border-0 sm:grid-cols-[11rem_1fr]">
                  <p className="text-[2.3rem] font-semibold leading-none tracking-tight text-data">{f.figure}</p>
                  <div><h3 className="text-xl">{f.title}</h3><p className="mt-1.5 max-w-[56ch] text-[1.04rem] text-soft">{f.detail}</p><p className="mt-2.5 max-w-[56ch] text-[1.04rem]"><span className="font-semibold">Why it matters:</span> {f.matters}</p></div>
                </div>
              ))}
            </div>
          </Section>
          <Section id="results"><Results slug={slug} /></Section>
          <Section id="questions">
            <p className="mb-5 max-w-[66ch] text-[1.07rem]">The questions a manager would ask, each with a direct answer.</p>
            <dl className="border-t border-line">{p.questions.map(([q, a]) => <div key={q} className="border-b border-line py-5 last:border-0"><dt className="text-lg font-semibold">{q}</dt><dd className="mt-1.5 max-w-[66ch] text-[1.04rem] text-soft">{a}</dd></div>)}</dl>
          </Section>
          <Section id="recommendations">
            <div className={`grid gap-4 ${p.recommendations.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
              {p.recommendations.map(r => <div key={r.action} className="rounded-2xl bg-panel p-6"><h3 className="text-xl">{r.action}</h3><p className="mt-2 text-[1.04rem] text-soft">{r.because}</p><p className="mt-3 text-[1.04rem]"><span className="font-semibold">Track:</span> {r.track}</p></div>)}
            </div>
            <h3 className="mb-3 mt-9 text-xl">Limits of this analysis</h3>
            <List items={p.limits} />
          </Section>
          <Section id="checks"><List items={p.checks} /></Section>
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
