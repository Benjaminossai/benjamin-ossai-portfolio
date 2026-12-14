import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Chip } from '../components/UI.jsx'
import { EXPLORERS } from '../components/Explorers.jsx'

export default function DashboardsPage() {
  const keys = Object.keys(EXPLORERS)
  const [k, setK] = useState('swift')
  const { title, Comp, data, note, project } = EXPLORERS[k]
  return (
    <main className="wrap fade" style={{ padding: '56px 20px 40px' }}>
      <div className="eyebrow">Interactive dashboards</div>
      <h1 style={{ fontSize: 'clamp(2rem,5vw,3rem)', margin: '8px 0 14px' }}>Explore the data</h1>
      <div className="notice">
        These dashboards run in your browser and are <strong>not Excel dashboards</strong>. The data is sample or simulated, as labelled on each tab, and is not live or real-time business data. The Excel dashboards are on the project pages.
      </div>
      <div className="tabs" role="tablist" aria-label="Dashboards">
        {keys.map((key) => (<button key={key} role="tab" aria-selected={k === key} className="tab" onClick={() => setK(key)}>{EXPLORERS[key].title}</button>))}
      </div>
      <div className="card">
        <div className="chips" style={{ marginBottom: 8 }}><Chip hl>Browser-based</Chip><Chip>{data}</Chip></div>
        <h2 style={{ fontSize: '1.5rem' }}>{title}</h2>
        <p className="muted small" style={{ margin: '6px 0 18px' }}>{note} <Link to={`/projects/${project}`} style={{ color: 'var(--accent)', fontWeight: 600 }}>Read the case study</Link></p>
        <Comp key={k} />
      </div>
    </main>
  )
}
