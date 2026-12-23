import { ArrowRight, Mail } from 'lucide-react'
import DotField from '../components/DotField'
import { CopyEmail, CvButton, Ext, btn } from '../components/ui'
import { PROJECTS } from '../data/projects'
import { LEARNING, SITE, SKILLS } from '../data/site'
import { Link } from '../lib/router'

const band = 'border-t border-line py-[clamp(4rem,8vw,7rem)]'

export default function Home() {
  return (
    <div className="page-in">
      <section className="wrap grid items-center gap-x-16 gap-y-12 py-[clamp(2.5rem,6vw,5.5rem)] lg:grid-cols-[1fr_1.12fr]">
        <div>
          <h1 className="text-[clamp(2.9rem,7vw,4.9rem)] leading-[.98]">{SITE.name}</h1>
          <p className="mt-4 text-xl text-soft">{SITE.title}, Excel and Google Sheets</p>
          <p className="mt-7 max-w-[26ch] text-balance text-[clamp(1.4rem,2.4vw,1.75rem)] font-medium leading-snug tracking-tight">{SITE.tagline}</p>
          <p className="mt-5 max-w-[50ch] text-[1.06rem] text-soft">
            I trained as a chemical engineer and I’m now building a career in data. I clean messy tables, build dashboards, and explain what the numbers mean for the business.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/#projects" className={btn.solid}>Explore my projects</Link>
            <CvButton />
          </div>
        </div>
        <DotField />
      </section>

      <section id="projects" className={`${band} bg-panel`}>
        <div className="wrap">
          <h2 className="h-section">Projects</h2>
          <p className="mt-4 max-w-[60ch] text-lg text-soft">Two complete analyses, from raw table to recommendation. Both use simulated practice data, and both workbooks are open to inspect.</p>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {PROJECTS.map(p => (
              <article key={p.slug} className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-raise transition-[border-color,box-shadow] duration-300 hover:border-ink hover:shadow-[0_18px_40px_-24px_rgb(0_0_0/.35)]">
                <div className="overflow-hidden border-b border-line bg-white">
                  <img src={p.cover} alt={p.coverAlt} width={p.coverSize[0]} height={p.coverSize[1]} loading="lazy" className="aspect-[990/485] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-soft">{p.category}</p>
                  <h3 className="mt-1.5 text-[1.7rem]">{p.short}</h3>
                  <p className="mt-3 text-[1.03rem] text-soft">{p.summary}</p>
                  <p className="mt-5 text-[1.12rem] font-medium leading-snug">{p.finding}.</p>
                  <ul aria-label="Tools used" className="mb-7 mt-5 flex flex-wrap gap-2">
                    {p.tools.map(t => <li key={t} className="rounded-full border border-line px-3 py-1 text-[.92rem]">{t}</li>)}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link to={`/projects/${p.slug}`} className="inline-flex min-h-11 items-center gap-2 font-semibold after:absolute after:inset-0" aria-label={`View case study: ${p.short}`}>
                      View case study <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
                    </Link>
                    <span className="relative z-10"><Ext href={p.sheet}>View original project</Ext></span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className={band}>
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="h-section">From chemical engineering to data</h2>
          <div className="max-w-[62ch] space-y-5 text-[1.12rem]">
            <p>I hold a Higher National Diploma in Chemical Engineering. Engineering is built on measurement: define the quantity, check the units, and question a result that looks wrong. I’m bringing that same discipline to data analytics.</p>
            <p>I’m drawn to business intelligence because the question is always practical. Which store needs attention? Which delivery zone is letting customers down? A good analysis gives someone a clear answer and shows how reliable it is.</p>
            <p>I’m at the start of this career. My strongest tool is Excel, I’m confident in Google Sheets, and I’m now learning SQL. I’m looking for an entry-level or junior data analyst role where I can contribute carefully and keep improving.</p>
          </div>
        </div>
      </section>

      <section id="skills" className={band}>
        <div className="wrap">
          <h2 className="h-section">Skills I can show</h2>
          <p className="mt-4 max-w-[60ch] text-lg text-soft">Each group links to the project where I used it.</p>
          <div className="mt-10 border-t border-ink">
            {SKILLS.map(s => (
              <div key={s.name} className="grid gap-x-8 gap-y-2 border-b border-line py-6 md:grid-cols-[1fr_1.35fr_1.15fr]">
                <h3 className="text-[1.3rem]">{s.name}</h3>
                <p className="text-soft">{s.items.join(', ')}</p>
                <Link to={s.to} className="textlink justify-self-start leading-snug">{s.proof}</Link>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5 rounded-3xl border border-dashed border-soft p-6 sm:p-8">
            <div className="flex-1 basis-72">
              <h3 className="text-[1.3rem]">Learning now</h3>
              <p className="mt-1 text-soft">I’m still developing these, so they are not in the projects above.</p>
            </div>
            <ul className="flex flex-wrap gap-2">{LEARNING.map(l => <li key={l} className="rounded-full bg-panel px-5 py-2 text-lg font-medium">{l}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="education" className={band}>
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="h-section">Education and certifications</h2>
          <div>
            <div className="border-t border-ink py-6">
              <h3 className="text-[1.4rem]">Higher National Diploma, Chemical Engineering</h3>
              <p className="mt-1.5 text-lg text-soft">Federal Polytechnic Nekede, Owerri. Upper Credit.</p>
            </div>
            <div className="border-t border-line py-6">
              <h3 className="text-[1.4rem]">National Diploma</h3>
              <p className="mt-1.5 text-lg text-soft">Upper Credit.</p>
            </div>
            <div className="border-y border-line py-6">
              <h3 className="text-[1.4rem]">Certifications</h3>
              <p className="mt-1.5 text-lg text-soft">None listed yet. I’ll add certificates here as I complete them.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-ink py-[clamp(4rem,8vw,7rem)] text-on-ink [--line:color-mix(in_srgb,var(--on-ink)_35%,transparent)]">
        <div className="wrap">
          <h2 className="max-w-[18ch] text-[clamp(2.2rem,5.4vw,4rem)]">Hiring a junior data analyst? Let’s talk.</h2>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Data analyst opportunity')}`} className="textlink mt-8 inline-block text-[clamp(1.05rem,2.6vw,1.6rem)] [overflow-wrap:anywhere]">{SITE.email}</a>
          <div className="mt-9 flex flex-wrap items-center gap-3 [&_.border]:hover:border-on-ink">
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('Data analyst opportunity')}`} className={`${btn.solid} !bg-on-ink !text-ink`}><Mail size={18} aria-hidden />Email me</a>
            <CopyEmail />
            <CvButton />
          </div>
          <div className="mt-10 flex gap-8 text-lg"><Ext href={SITE.linkedin}>LinkedIn</Ext><Ext href={SITE.github}>GitHub</Ext></div>
        </div>
      </section>
    </div>
  )
}
