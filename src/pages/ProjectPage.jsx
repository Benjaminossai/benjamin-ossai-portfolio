import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Download, FileSpreadsheet } from 'lucide-react'
import { Chip, Kpi } from '../components/UI.jsx'
import { EXPLORERS } from '../components/Explorers.jsx'
import { PROJECTS, getProject } from '../data/projects.js'

const List = ({ items }) => (
  <ul className="list">{items.map((t) => (<li key={t}><Check size={16} /><span>{t}</span></li>))}</ul>
)
const Block = ({ title, children }) => (<div className="p-sec"><h2>{title}</h2>{children}</div>)

function Shot({ src, alt, caption, optional }) {
  const [ok, setOk] = useState(true)
  if (!ok) return null
  return (
    <figure style={{ margin: '0 0 18px' }}>
      <div className="frame"><img src={src} alt={alt} onError={optional ? () => setOk(false) : undefined} /></div>
      <figcaption className="cap">{caption}</figcaption>
    </figure>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const p = getProject(slug)
  if (!p) return (<main className="wrap" style={{ padding: '80px 20px' }}><h1>Project not found</h1><p style={{ marginTop: 12 }}><Link className="back" to="/">Back to home</Link></p></main>)
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length]
  const ex = p.viz.type === 'explorer' ? EXPLORERS[p.viz.explorer] : null
  return (
    <main className="wrap fade" style={{ padding: '44px 20px 70px' }}>
      <Link className="back" to={{ pathname: '/', hash: '#projects' }}><ArrowLeft size={16} /> All projects</Link>
      <div className="chips" style={{ marginTop: 22 }}><Chip hl>{p.tag}</Chip><Chip>{p.dataLabel}</Chip><Chip>{p.area}</Chip></div>
      <h1 style={{ fontSize: 'clamp(2rem,5vw,3.2rem)', margin: '12px 0' }}>{p.title}</h1>
      <p className="muted" style={{ fontSize: '1.08rem', maxWidth: 760 }}>{p.problem}</p>
      <div className="chips" style={{ marginTop: 16 }}>{p.tools.map((t) => <Chip key={t}>{t}</Chip>)}</div>
      <div className="kpis" style={{ marginTop: 26 }}>{p.kpis.map((k) => <Kpi key={k.l} label={k.l} value={k.v} sub={k.s} />)}</div>

      <Block title="Dashboard">
        {p.viz.type === 'image' ? <Shot src={p.viz.src} alt={p.viz.alt} caption={p.viz.caption} /> : null}
        {ex ? (<>
          {p.viz.image ? <Shot src={p.viz.image} alt={p.viz.imageAlt} caption={p.viz.imageCaption} optional /> : null}
          <div className="notice"><strong>Interactive browser version.</strong> {p.limits} Data: {ex.data}.</div>
          <div className="card"><ex.Comp /></div>
        </>) : null}
        {p.download ? (
          <div className="card" style={{ marginTop: 18 }}>
            <div className="row" style={{ marginTop: 0, alignItems: 'center', justifyContent: 'space-between' }}>
              <div><h3 style={{ display: 'flex', gap: 8, alignItems: 'center' }}><FileSpreadsheet size={18} /> Excel workbook</h3><p className="muted small">Open it in Microsoft Excel to inspect the data, formulas and dashboard.</p></div>
              <a className="btn primary" href={p.download.href} download>{p.download.label} <Download size={16} /></a>
            </div>
            <div style={{ marginTop: 14 }}><List items={p.workbook} /></div>
            {p.viz.type === 'image' ? <p className="muted small" style={{ marginTop: 12 }}>{p.limits}</p> : null}
          </div>
        ) : <p className="muted small" style={{ marginTop: 14 }}>{p.limits}</p>}
      </Block>

      <div className="split">
        <Block title="Business problem"><p className="muted">{p.problem}</p></Block>
        <Block title="Project objectives"><List items={p.objectives} /></Block>
      </div>

      <Block title="Dataset">
        <p className="muted" style={{ marginBottom: 14 }}>{p.dataset}</p>
        {p.sample ? (
          <div className="card scroll">
            <table>
              <thead><tr>{p.sample.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
              <tbody>{p.sample.rows.map((r, i) => (<tr key={i}>{r.map((v, j) => <td key={j}>{v}</td>)}</tr>))}</tbody>
            </table>
            <p className="cap">Sample rows from the cleaned dataset (simulated).</p>
          </div>
        ) : null}
      </Block>

      <div className="split">
        <Block title="Data cleaning process"><List items={p.cleaning} /></Block>
        <Block title="Analytical methodology"><List items={p.method} /></Block>
      </div>
      <div className="split">
        <Block title="Insights and findings"><List items={p.insights} /></Block>
        <Block title="Business recommendations"><List items={p.recs} /></Block>
      </div>

      <div className="row" style={{ marginTop: 40, justifyContent: 'space-between' }}>
        <Link className="btn" to="/dashboards">Interactive dashboards</Link>
        <Link className="btn primary" to={`/projects/${next.slug}`}>Next: {next.title}</Link>
      </div>
    </main>
  )
}
