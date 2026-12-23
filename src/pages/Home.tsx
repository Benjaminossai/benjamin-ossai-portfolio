import type { CSSProperties, ReactNode } from 'react'
import { ArrowRight, Download, Mail } from 'lucide-react'
import AskData from '../components/AskData'
import FormulaLab from '../components/FormulaLab'
import Heatmap from '../components/Heatmap'
import MarginLab from '../components/MarginLab'
import Story from '../components/Story'
import { CopyEmail, CvButton, Ext, btn } from '../components/ui'
import { PROJECTS, workbook, type Project } from '../data/projects'
import { CERTIFICATE, LEARNING, SITE, SKILLS } from '../data/site'
import { trackGlow, useReveal } from '../lib/motion'
import { Link } from '../lib/router'

const band = 'py-[clamp(5rem,10vw,9.5rem)]'

function Feature({ p, tool, title, flip }: { p: Project; tool: ReactNode; title: string; flip?: boolean }) {
  return (
    <article className={`reveal grid items-center gap-x-16 gap-y-9 ${flip ? 'lg:grid-cols-[1.25fr_1fr]' : 'lg:grid-cols-[1fr_1.25fr]'}`}>
      <div className={flip ? 'lg:order-2' : ''}>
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
          <a href={workbook(p)} aria-label={`Download the ${p.short} Excel file`} className={btn.line}><Download size={18} aria-hidden />Download Excel file</a>
          <Ext href={p.sheet}>Open in Google Sheets</Ext>
        </div>
      </div>
      <div className="card glow p-5 shadow-[0_40px_90px_-60px_rgb(10_15_50/.55)] sm:p-8" onPointerMove={trackGlow}>
        <p className="mb-6 text-[1.35rem] font-semibold leading-tight tracking-tight">{title}</p>
        {tool}
      </div>
    </article>
  )
}

export default function Home() {
  const page = useReveal<HTMLDivElement>()
  const [mart, swift] = PROJECTS
  return (
    <div ref={page} className="page-in">
      <div data-band><Story /></div>

      <section id="projects" className={band}>
        <div className="wrap">
          <div className="reveal max-w-[52rem]">
            <h2 className="h-section">Two projects you can try, not just read</h2>
            <p className="mt-6 max-w-[56ch] text-[1.2rem] leading-relaxed text-soft">Each one goes from raw table to recommendation. Try the tools below, or download the full workbook.</p>
          </div>
          <div className="mt-[clamp(3.5rem,7vw,6rem)] space-y-[clamp(5rem,10vw,9rem)]">
            <Feature p={mart} title="Change a margin and watch the profit" tool={<MarginLab />} />
            <Feature p={swift} title="Where and when deliveries slip" tool={<Heatmap />} flip />
          </div>
        </div>
      </section>

      <section id="ask" className={`${band} bg-panel`}>
        <div className="wrap">
          <h2 className="reveal h-section">Ask the data</h2>
          <p className="reveal mb-12 mt-6 max-w-[56ch] text-[1.2rem] leading-relaxed text-soft">Questions a manager would ask. Each answer comes with the numbers behind it.</p>
          <div className="reveal"><AskData /></div>
        </div>
      </section>

      <section id="formulas" className={band}>
        <div className="wrap">
          <h2 className="reveal h-section max-w-[17ch]">The formulas doing the work</h2>
          <p className="reveal mb-12 mt-6 max-w-[58ch] text-[1.2rem] leading-relaxed text-soft">Five formulas from the CityMart workbook, in the order the data passes through them.</p>
          <div className="reveal"><FormulaLab /></div>
        </div>
      </section>

      <section id="skills" className={`${band} pt-0`}>
        <div className="wrap">
          <h2 className="reveal h-section">Skills, with evidence</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {SKILLS.map((s, i) => (
              <Link key={s.name} to={s.to} onPointerMove={trackGlow} style={{ '--d': `${(i % 3) * 80}ms` } as CSSProperties}
                className={`reveal card glow group flex min-h-[17rem] flex-col p-7 transition-colors hover:border-ink ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${i === 4 ? 'md:col-span-2 lg:col-span-3' : ''}`}>
                <h3 className="text-[1.6rem]">{s.name}</h3>
                <p className="mt-3 text-soft">{s.items.join(', ')}</p>
                <p className="mt-auto flex items-end justify-between gap-4 pt-8 font-semibold leading-snug">{s.proof}<ArrowRight size={20} aria-hidden className="mb-0.5 shrink-0 transition-transform group-hover:translate-x-1" /></p>
              </Link>
            ))}
          </div>
          <div className="reveal mt-4 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-[26px] border border-dashed border-soft p-7">
            <div><h3 className="text-[1.6rem]">Learning now</h3><p className="mt-1.5 text-soft">Still developing, so not used in the projects above.</p></div>
            <ul className="flex flex-wrap gap-2.5">{LEARNING.map(l => <li key={l} className="rounded-full bg-panel px-6 py-2.5 text-[1.15rem] font-semibold">{l}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="about" className={`${band} bg-panel`}>
        <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-[1.25fr_1fr]">
          <div className="reveal">
            <h2 className="h-section">From chemical engineering to data</h2>
            <div className="mt-9 max-w-[58ch] space-y-5 text-[1.18rem] leading-relaxed">
              <p>I hold a Higher National Diploma in Chemical Engineering. Engineering is built on measurement: define the quantity, check the units, and question a result that looks wrong. I’m bringing that same discipline to data analytics.</p>
              <p>I’m drawn to business intelligence because the question is always practical. Which store needs attention? Which delivery zone is letting customers down? A good analysis gives someone a clear answer and shows how reliable it is.</p>
              <p>I’m at the start of this career. My strongest tool is Excel, and I’m now learning SQL. I’m looking for an entry-level or junior data analyst role, and my engineering background suits teams in manufacturing, energy and consumer goods especially well.</p>
            </div>
          </div>
          <div id="education" className="reveal lg:pt-3">
            <h3 className="mb-7 text-[1.6rem]">Education and certifications</h3>
            <ol className="relative space-y-9 border-l-2 border-line pl-8">
              {[
                ['National Diploma', 'Upper Credit', true],
                ['Higher National Diploma, Chemical Engineering', 'Federal Polytechnic Nekede, Owerri. Upper Credit', true],
                ['Two Google Sheets projects completed', 'Retail sales and delivery operations', true],
                ['Foundations: Data, Data, Everywhere', 'Google, through Coursera. Completed January 2026', true, CERTIFICATE],
              ].map(([t, d, done, link]) => (
                <li key={t as string} className="relative"><span className={`absolute -left-[41px] top-1 size-4 rounded-full border-[3px] ${done ? 'border-data bg-data' : 'border-soft bg-panel'}`} />
                  <p className="text-[1.2rem] font-semibold leading-snug tracking-tight">{t}</p><p className="mt-1 text-soft">{d}.</p>{link && <p className="mt-2"><Ext href={link as string}>Verify certificate</Ext></p>}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-brand py-[clamp(6rem,12vw,11rem)] text-white [--line:rgb(255_255_255/.45)]">
        <div aria-hidden className="absolute inset-0 opacity-[.17] [background-image:radial-gradient(#fff_2.2px,transparent_2.6px)] [background-size:26px_26px] [mask-image:linear-gradient(115deg,transparent_35%,#000)]" />
        <div className="wrap relative">
          <h2 className="reveal max-w-[13ch] text-[clamp(2.9rem,8vw,7rem)] leading-[.95]">Hiring a junior data analyst?</h2>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Data analyst opportunity')}`} className="reveal textlink mt-10 inline-block text-[clamp(1.1rem,3vw,2.1rem)] font-medium tracking-tight [overflow-wrap:anywhere]">{SITE.email}</a>
          <div className="reveal mt-10 flex flex-wrap items-center gap-3 [&_.border]:hover:border-white">
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Data analyst opportunity')}`} className={`${btn.solid} !bg-white !text-night hover:!bg-white/85`}><Mail size={18} aria-hidden />Email me</a>
            <CopyEmail /><CvButton />
          </div>
          <div className="reveal mt-12 flex gap-8 text-[1.15rem] font-medium"><Ext href={SITE.linkedin}>LinkedIn</Ext><Ext href={SITE.github}>GitHub</Ext></div>
        </div>
      </section>
    </div>
  )
}
