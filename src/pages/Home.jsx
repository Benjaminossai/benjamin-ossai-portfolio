import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Download, Mail } from 'lucide-react'
import { Brand, Chip, Section } from '../components/UI.jsx'
import { CONTACT, JOURNEY, PROCESS, SKILLS } from '../data/site.js'
import { PROJECTS } from '../data/projects.js'

function Hero() {
  return (
    <div className="wrap hero fade">
      <div>
        <Chip hl>Open to junior and entry-level data analyst roles</Chip>
        <h1 style={{ marginTop: 18 }}>Benjamin Ossai</h1>
        <p className="role">Aspiring Data Analyst</p>
        <p className="lead">I turn spreadsheets into clear answers. My strongest tools are Microsoft Excel and Google Sheets, and I am actively learning SQL, Python and Power BI to go further.</p>
        <ul className="ticks">
          {['Where is margin leaking, and which discounts are the cause?', 'Which customers come back, and which channels bring them?', 'Where do operations slow down, and what should change first?'].map((t) => (
            <li key={t}><Check size={16} />{t}</li>
          ))}
        </ul>
        <div className="row">
          <Link className="btn primary" to={{ pathname: '/', hash: '#projects' }}>View projects <ArrowRight size={16} /></Link>
          <a className="btn" href={CONTACT.cv} download>Download CV <Download size={16} /></a>
          <Link className="btn" to={{ pathname: '/', hash: '#contact' }}>Contact me <Mail size={16} /></Link>
        </div>
      </div>
      <div>
        <div className="frame"><img src="/images/sales-dashboard.png" alt="Excel Sales Performance Dashboard with KPI cards and charts" /></div>
        <p className="cap">Sales Performance Dashboard, built in Excel on simulated data. <Link to="/projects/sales-performance-dashboard" style={{ color: 'var(--accent)', fontWeight: 600 }}>Read the case study</Link></p>
      </div>
    </div>
  )
}

function About() {
  return (
    <Section id="about" eyebrow="About" title="Structured thinking, applied to business data">
      <div className="split">
        <div className="muted" style={{ display: 'grid', gap: 14, fontSize: '1.02rem' }}>
          <p>I am transitioning into data analytics from a Chemical Engineering background. Engineering taught me to break complex systems into measurable parts, to question the numbers, and to document how I got an answer.</p>
          <p>My strongest skills are Microsoft Excel and Google Sheets: cleaning messy data, building formula-driven summaries, and turning them into dashboards a manager can read in seconds. I am building SQL, Python and Power BI skills alongside, and applying each to the same kinds of business questions.</p>
          <p>A background in graphic design shapes how I present results: clear layout, honest charts and one message per visual.</p>
        </div>
        <div className="card">
          <h3>How to read this portfolio</h3>
          <ul className="list" style={{ marginTop: 12 }}>
            {['Excel dashboards are built on simulated data for fictional businesses, and say so.', 'Interactive dashboards run in the browser and are separate from the Excel work.', 'Skill levels are stated honestly, including what I am still learning.', 'Nothing here is live or real-time business data.'].map((t) => (
              <li key={t}><Check size={16} /><span>{t}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Technical skills" title="Honest proficiency levels">
      <div className="grid g3">
        {SKILLS.map((s) => (
          <div key={s.n} className="card skill">
            <div className="top2"><h3>{s.n}</h3><Chip hl={s.score >= 3}>{s.tier}</Chip></div>
            <div className="bar" aria-label={`${s.n}: ${s.tier}`}>{[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= s.score ? 'on' : ''} />)}</div>
            <p className="muted small">{s.note}</p>
          </div>
        ))}
      </div>
      <h3 className="serif" style={{ fontSize: '1.4rem', margin: '40px 0 14px' }}>My development journey</h3>
      <div className="tl">
        {JOURNEY.map((j) => (
          <div key={j.t} className="card"><div className="eyebrow">{j.t}</div><h3 style={{ margin: '6px 0 8px' }}>{j.h}</h3><p className="muted small">{j.d}</p></div>
        ))}
      </div>
    </Section>
  )
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Case studies">
      <div className="grid g2">
        {PROJECTS.map((p) => (
          <Link key={p.slug} to={`/projects/${p.slug}`} className="card pcard">
            <div className="chips"><Chip hl>{p.tag}</Chip><Chip>{p.dataLabel}</Chip></div>
            <h3 className="serif" style={{ fontSize: '1.3rem' }}>{p.title}</h3>
            <p className="muted small">{p.summary}</p>
            <div className="chips">{p.tools.slice(0, 4).map((t) => <Chip key={t}>{t}</Chip>)}</div>
            <span style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '.9rem', display: 'inline-flex', gap: 6, alignItems: 'center' }}>Read case study <ArrowRight size={15} /></span>
          </Link>
        ))}
      </div>
      <div className="card" style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', justifyContent: 'space-between' }}>
        <div><h3>Interactive dashboards</h3><p className="muted small">Filter, compare and explore the datasets in your browser. These are separate from the Excel dashboards.</p></div>
        <Link className="btn primary" to="/dashboards">Open dashboards <ArrowRight size={16} /></Link>
      </div>
    </Section>
  )
}

function Process() {
  return (
    <Section id="process" eyebrow="My analytical process" title="How I approach a problem">
      <div className="grid g3">
        {PROCESS.map(([t, d], i) => (
          <div key={t} className="card"><div className="serif" style={{ color: 'var(--accent)', fontSize: '1.6rem' }}>0{i + 1}</div><h3 style={{ margin: '6px 0' }}>{t}</h3><p className="muted small">{d}</p></div>
        ))}
      </div>
    </Section>
  )
}

function Resume() {
  return (
    <Section id="resume" eyebrow="Resume" title="Download my CV">
      <div className="split">
        <div className="card">
          <h3>Summary</h3>
          <ul className="list" style={{ marginTop: 12 }}>
            {['Aspiring Data Analyst targeting junior, entry-level and BI analyst roles', 'Strongest skills: Microsoft Excel and Google Sheets', 'Developing: data cleaning, data visualization, SQL, Python, Power BI', 'Background in Chemical Engineering and graphic design', 'Portfolio of four business analytics case studies'].map((t) => (<li key={t}><Check size={16} /><span>{t}</span></li>))}
          </ul>
        </div>
        <div className="card" style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
          <p className="muted">A one-page PDF with my profile, skills and portfolio projects.</p>
          <div className="row" style={{ marginTop: 0 }}>
            <a className="btn primary" href={CONTACT.cv} download>Download CV <Download size={16} /></a>
            <a className="btn" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer"><Brand type="linkedin" name="LinkedIn" /> LinkedIn</a>
          </div>
        </div>
      </div>
    </Section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.target)
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.get('name'))}&body=${encodeURIComponent(f.get('message') + '\n\nReply to: ' + f.get('email'))}`
    setSent(true)
  }
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk">
      <div className="split">
        <div className="grid" style={{ alignContent: 'start' }}>
          <a className="card btn" href={`mailto:${CONTACT.email}`} style={{ borderRadius: 14, padding: 18 }}><Mail size={20} /> {CONTACT.email}</a>
          <a className="card btn" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" style={{ borderRadius: 14, padding: 18 }}><Brand type="linkedin" name="LinkedIn" /> LinkedIn profile</a>
          <a className="card btn" href={CONTACT.github} target="_blank" rel="noopener noreferrer" style={{ borderRadius: 14, padding: 18 }}><Brand type="github" name="GitHub" /> github.com/Benjaminossai</a>
        </div>
        <form className="card" onSubmit={submit}>
          <label className="f">Name<input name="name" required autoComplete="name" /></label>
          <label className="f">Email<input name="email" type="email" required autoComplete="email" /></label>
          <label className="f">Message<textarea name="message" rows={4} required /></label>
          <button className="btn primary" type="submit" style={{ justifySelf: 'start' }}>Send message <ArrowRight size={16} /></button>
          {sent ? <p className="muted small" role="status">Opening your email app. This form sends through your own mail client.</p> : null}
        </form>
      </div>
    </Section>
  )
}

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Process />
      <Resume />
      <Contact />
    </main>
  )
}
