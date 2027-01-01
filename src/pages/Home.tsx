import type { ReactNode } from 'react'
import { ArrowRight, Mail } from 'lucide-react'
import AskData from '../components/AskData'
import BasketLab from '../components/BasketLab'
import DotWave from '../components/DotWave'
import FormulaLab from '../components/FormulaLab'
import Heatmap from '../components/Heatmap'
import Layers from '../components/Layers'
import MarginLab from '../components/MarginLab'
import MartLab from '../components/MartLab'
import MessageForm from '../components/MessageForm'
import QueryLab from '../components/QueryLab'
import PriceRibbon from '../components/PriceRibbon'
import Rise from '../components/Rise'
import SkillArt from '../components/SkillArt'
import SkillTracker from '../components/SkillTracker'
import Story from '../components/Story'
import { CopyEmail, CvButton, Ext, btn } from '../components/ui'
import { PROJECTS, type Project } from '../data/projects'
import { CERTIFICATE, SITE, SKILLS } from '../data/site'
import { tilt, trackGlow, useDepth, useReveal } from '../lib/motion'
import { Link } from '../lib/router'

const band = 'py-[clamp(5rem,10vw,9.5rem)]'

function Feature({ p, tool, title, flip }: { p: Project; tool: ReactNode; title: string; flip?: boolean }) {
  return (
    <article className={`grid items-center gap-x-16 gap-y-9 *:min-w-0 ${flip ? 'lg:grid-cols-[1.25fr_1fr]' : 'lg:grid-cols-[1fr_1.25fr]'}`}>
      <div className={`reveal ${flip ? 'lg:order-2' : ''}`}>
        <p className="text-lg text-soft">{p.category}</p>
        <h3 className="mt-2 text-[clamp(2rem,3.8vw,3.3rem)]">{p.short}</h3>
        <p className="mt-5 max-w-[46ch] text-[1.12rem] leading-relaxed text-soft">{p.summary}</p>
        <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6">
          {p.facts.map(([k, v]) => <div key={k}><dt className="text-[.95rem] text-soft">{k}</dt><dd className="text-[1.9rem] font-semibold leading-tight tracking-tight">{v}</dd></div>)}
        </dl>
        <ul className="mt-6 space-y-3 border-t border-line pt-6">
          {p.findings.slice(0, 3).map(f => <li key={f.title} className="grid grid-cols-[5.6rem_1fr] gap-x-4"><span className="text-[1.15rem] font-semibold leading-snug text-data">{f.figure}</span><span className="leading-snug">{f.title}</span></li>)}
        </ul>
        <p className="mt-6 text-[.98rem] text-soft">{p.tools.join(', ')}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link to={`/projects/${p.slug}`} aria-label={`View case study: ${p.short}`} className={`${btn.solid} group`}>View case study <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" /></Link>
          {p.sheet && <Ext href={p.sheet}>Open in Google Sheets</Ext>}
        </div>
      </div>
      <div data-morph={p.slug} data-depth="rise" className="card glow p-5 shadow-[var(--float)] sm:p-8" onPointerMove={trackGlow}>
        <p className="mb-6 text-[1.35rem] font-semibold leading-tight tracking-tight">{title}</p>
        {tool}
      </div>
    </article>
  )
}

export default function Home() {
  const page = useReveal<HTMLDivElement>()
  useDepth(page)
  const [mart, swift, food, sql, martSql] = PROJECTS
  return (
    <div ref={page} >
      <div data-band><Story /><PriceRibbon /></div>

      <section id="projects" className={band}>
        <div className="wrap">
          <div className="max-w-[52rem]">
            <h2 className="reveal rise h-section"><Rise>Five projects you can try, not just read</Rise></h2>
            <p className="reveal lead mt-6">Each one goes from raw table to recommendation. Try the tools below, or open a case study for the full story.</p>
          </div>
          <div className="mt-[clamp(3.5rem,7vw,6rem)] space-y-[clamp(5rem,10vw,9rem)]">
            <Feature p={food} title="Build a basket and see what each zone pays" tool={<BasketLab />} />
            <Feature p={mart} title="Change a margin and watch the profit" tool={<MarginLab />} flip />
            <Feature p={swift} title="Where and when deliveries slip" tool={<Heatmap />} />
            <Feature p={sql} title="Ask a question, watch the query answer" tool={<QueryLab />} flip />
            <Feature p={martSql} title="Join three tables and question them" tool={<MartLab />} />
          </div>
        </div>
      </section>

      <Layers />

      <section id="ask" className={band}>
        <div className="wrap">
          <h2 className="reveal rise h-section"><Rise>Ask the data</Rise></h2>
          <p className="reveal lead mb-12 mt-6">Questions a manager would ask. Each answer comes with the numbers behind it.</p>
          <div data-depth="rise"><AskData /></div>
        </div>
      </section>

      <section id="formulas" className={`${band} bg-panel`}>
        <div className="wrap">
          <h2 className="reveal rise h-section max-w-[17ch]"><Rise>The formulas doing the work</Rise></h2>
          <p className="reveal lead mb-12 mt-6">Five formulas from the CityMart workbook, in the order the data passes through them.</p>
          <div data-depth="rise"><FormulaLab /></div>
        </div>
      </section>

      <section id="skills" className={band}>
        <div className="wrap">
          <h2 className="reveal rise h-section"><Rise>Skills, with evidence</Rise></h2>
          <p className="reveal lead mt-6">I’m an aspiring data analyst building practical ability through spreadsheet analysis, data cleaning and exploration, SQL query writing, dashboards and work with simulated datasets.</p>
          <div className="mt-14 grid gap-4 [perspective:1300px] md:grid-cols-2 lg:grid-cols-6">
            {SKILLS.map((s, i) => (
              <Link key={s.name} to={s.to} onPointerMove={e => { trackGlow(e); tilt(e) }} onPointerDown={tilt} data-depth={i % 2 ? 'right' : 'left'}
                className={`lift card glow group flex flex-col p-7 lg:p-8 ${i < 3 ? 'min-h-[16.5rem] lg:col-span-2' : 'min-h-[13.5rem] lg:col-span-3'} ${i === 4 ? 'md:col-span-2 lg:col-span-3' : ''}`}>
                <SkillArt kind={i} />
                <h3 className="text-[1.6rem]">{s.name}</h3>
                <p className="mt-3 text-soft">{s.items.join(', ')}</p>
                <p className="mt-auto flex items-end justify-between gap-4 pt-8 font-semibold leading-snug">{s.proof}<ArrowRight size={20} aria-hidden className="mb-0.5 shrink-0 transition-transform group-hover:translate-x-1" /></p>
              </Link>
            ))}
          </div>
          <SkillTracker />
        </div>
      </section>

      <section id="about" className={`${band} relative overflow-hidden bg-panel`}>
        <div aria-hidden className="dots absolute inset-0 text-data opacity-[.13] [mask-image:linear-gradient(245deg,#000,transparent_38%)]" />
        <div className="wrap relative grid gap-x-20 gap-y-14 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h2 className="reveal rise h-section"><Rise>From chemical engineering to data</Rise></h2>
            <div className="reveal mt-9 max-w-[58ch] space-y-5 text-[1.18rem] leading-relaxed">
              <p>I hold a Higher National Diploma in Chemical Engineering. Engineering is built on measurement: define the quantity, check the units, and question a result that looks wrong. I’m bringing that same discipline to data analytics.</p>
              <p>I’m drawn to business intelligence because the question is always practical. Which store needs attention? Which delivery zone is letting customers down? A good analysis gives someone a clear answer and shows how reliable it is.</p>
              <p>I’m at the start of this career. My strongest tool is Excel, backed by hands-on Google Sheets work. I’m practising SQL at beginner level, and Power BI and Python come next. I’m looking for an entry-level or junior data analyst role, and my engineering background suits teams in manufacturing, energy and consumer goods especially well.</p>
            </div>
          </div>
          <div id="education" className="reveal lg:pt-3">
            <h3 className="mb-7 text-[1.6rem]">Education and certifications</h3>
            <ol className="relative space-y-9 border-l-2 border-line pl-8">
              {[
                ['National Diploma, Chemical Engineering', 'Delta State Polytechnic, Ogwashi-Uku. 2021 – 2023. Upper Credit', true],
                ['Higher National Diploma, Chemical Engineering', 'Federal Polytechnic Nekede, Owerri. 2024 – 2026. Upper Credit', true],
                ['Five portfolio projects completed', 'Retail sales, delivery operations, national food prices and SQL practice', true],
                ['Foundations: Data, Data, Everywhere', 'Google, through Coursera. Completed January 2026', true, CERTIFICATE],
              ].map(([t, d, done, link]) => (
                <li key={t as string} className="relative"><span className={`absolute -left-[41px] top-1 size-4 rounded-full border-[3px] ${done ? 'border-data bg-data' : 'border-soft bg-panel'}`} />
                  <p className="text-[1.2rem] font-semibold leading-snug tracking-tight">{t}</p><p className="mt-1 text-soft">{d}.</p>{link && <p className="mt-2"><Ext href={link as string}>Verify certificate</Ext></p>}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-brand py-[clamp(6rem,12vw,11rem)] text-white">
        <DotWave className="opacity-[.28] [mask-image:linear-gradient(115deg,transparent_35%,#000)]" />
        <div className="wrap relative grid items-center gap-x-16 gap-y-14 lg:grid-cols-[1.05fr_1fr]">
          <div className="[--line:rgb(255_255_255/.45)]">
          <h2 className="reveal rise max-w-[13ch] text-[clamp(2.9rem,6.2vw,5.6rem)] leading-[.95]"><Rise>Hiring a junior data analyst?</Rise></h2>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Data analyst opportunity')}`} className="reveal textlink mt-10 inline-block text-[clamp(1.1rem,2.3vw,1.7rem)] font-medium tracking-tight [overflow-wrap:anywhere]">{SITE.email}</a>
          <div className="reveal mt-10 flex flex-wrap items-center gap-3 [&_.border]:hover:border-white">
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Data analyst opportunity')}`} className={`${btn.solid} !bg-white !text-night hover:!bg-white/85`}><Mail size={18} aria-hidden />Email me</a>
            <CopyEmail /><CvButton />
          </div>
          <div className="reveal mt-12 flex gap-8 text-[1.15rem] font-medium"><Ext href={SITE.linkedin}>LinkedIn</Ext><Ext href={SITE.github}>GitHub</Ext></div>
          </div>
          <div data-depth="door"><MessageForm /></div>
        </div>
      </section>
    </div>
  )
}
