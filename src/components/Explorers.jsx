import { useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts'
import swift from '../data/swift.json'
import sales from '../data/sales.json'
import retention from '../data/retention.json'
import { Kpi, Select, ChartBox, COLORS, TT } from './UI.jsx'
import { MON, money, naira, num, pct } from '../lib/fmt.js'

const sum = (a, f) => a.reduce((t, r) => t + f(r), 0)
const short = (s) => (s === 'Victoria Island' ? 'V. Island' : s)

/* ---------------- Swift Dispatch (practice dataset) ---------------- */
export function SwiftExplorer() {
  const [zone, setZone] = useState('All')
  const [svc, setSvc] = useState('All')
  const [q, setQ] = useState('All')
  const d = useMemo(() => {
    const rows = swift.rows.filter((r) => (zone === 'All' || swift.zones[r[1]] === zone) && (svc === 'All' || swift.services[r[2]] === svc) && (q === 'All' || 'Q' + r[3] === q))
    const delivered = rows.filter((r) => r[6] >= 0)
    const rate = (a, den) => (den.length ? +((100 * a.length) / den.length).toFixed(1) : null)
    return {
      orders: rows.length,
      rev: sum(rows, (r) => r[5]),
      ontime: delivered.length ? delivered.filter((r) => r[6] === 1).length / delivered.length : null,
      failed: rows.length ? rows.filter((r) => r[4] === 1).length / rows.length : null,
      byMonth: MON.slice(0, 6).map((n, i) => ({ n, Orders: rows.filter((r) => r[0] === i + 1).length })),
      byZone: swift.zones.map((z, i) => {
        const zr = rows.filter((r) => r[1] === i)
        const dz = zr.filter((r) => r[6] >= 0)
        return { n: z, 'On-time %': rate(dz.filter((r) => r[6] === 1), dz), 'Failed %': rate(zr.filter((r) => r[4] === 1), zr) }
      }),
      bySvc: swift.services.map((s, i) => ({ n: s, 'Revenue (₦k)': +(sum(rows.filter((r) => r[2] === i), (r) => r[5]) / 1000).toFixed(1) })),
    }
  }, [zone, svc, q])
  const ax = { interval: 0, tickFormatter: short }
  return (
    <div>
      <div className="filters">
        <Select label="Zone" value={zone} onChange={setZone} options={['All', ...swift.zones]} />
        <Select label="Service type" value={svc} onChange={setSvc} options={['All', ...swift.services]} />
        <Select label="Quarter" value={q} onChange={setQ} options={['All', 'Q1', 'Q2']} />
      </div>
      <div className="kpis">
        <Kpi label="Total orders" value={num(d.orders)} />
        <Kpi label="Total revenue" value={naira(d.rev)} />
        <Kpi label="On-time rate" value={d.ontime == null ? 'n/a' : pct(d.ontime)} sub="delivered orders only" />
        <Kpi label="Failed-delivery rate" value={d.failed == null ? 'n/a' : pct(d.failed)} sub="all orders" />
      </div>
      <div className="charts">
        <ChartBox title="Orders by month">
          <LineChart data={d.byMonth}><CartesianGrid vertical={false} /><XAxis dataKey="n" /><YAxis width={34} allowDecimals={false} /><Tooltip {...TT} /><Line type="monotone" dataKey="Orders" stroke={COLORS[0]} strokeWidth={2.5} dot={{ r: 3 }} /></LineChart>
        </ChartBox>
        <ChartBox title="On-time rate by zone (%)">
          <BarChart data={d.byZone}><CartesianGrid vertical={false} /><XAxis dataKey="n" {...ax} /><YAxis width={34} domain={[0, 100]} /><Tooltip {...TT} /><Bar dataKey="On-time %" fill={COLORS[0]} radius={[4, 4, 0, 0]} /></BarChart>
        </ChartBox>
        <ChartBox title="Revenue by service type (₦ thousand)">
          <BarChart data={d.bySvc}><CartesianGrid vertical={false} /><XAxis dataKey="n" /><YAxis width={44} /><Tooltip {...TT} /><Bar dataKey="Revenue (₦k)" fill={COLORS[1]} radius={[4, 4, 0, 0]} /></BarChart>
        </ChartBox>
        <ChartBox title="Failed-delivery rate by zone (%)">
          <BarChart data={d.byZone}><CartesianGrid vertical={false} /><XAxis dataKey="n" {...ax} /><YAxis width={34} /><Tooltip {...TT} /><Bar dataKey="Failed %" fill={COLORS[3]} radius={[4, 4, 0, 0]} /></BarChart>
        </ChartBox>
      </div>
    </div>
  )
}

/* ---------------- Sales explorer (simulated data) ---------------- */
export function SalesExplorer() {
  const [reg, setReg] = useState('All')
  const [cat, setCat] = useState('All')
  const [yr, setYr] = useState('All')
  const cats = [...new Set(sales.products.map((p) => p.c))]
  const d = useMemo(() => {
    const okC = (r) => cat === 'All' || sales.products[r[3]].c === cat
    const okR = (r) => reg === 'All' || sales.regions[r[2]] === reg
    const okY = (r) => yr === 'All' || String(r[0]) === yr
    const inY = sales.rows.filter((r) => okC(r) && okR(r) && okY(r))
    const rev = sum(inY, (r) => r[4]), profit = sum(inY, (r) => r[5])
    const monthly = MON.map((n, i) => ({ n, 2024: Math.round(sum(sales.rows.filter((r) => okC(r) && okR(r) && r[0] === 2024 && r[1] === i + 1), (r) => r[4])), 2025: Math.round(sum(sales.rows.filter((r) => okC(r) && okR(r) && r[0] === 2025 && r[1] === i + 1), (r) => r[4])) }))
    const t24 = sum(monthly, (m) => m[2024]), t25 = sum(monthly, (m) => m[2025])
    const byRegion = sales.regions.map((g, i) => { const rr = sales.rows.filter((r) => r[2] === i && okC(r) && okY(r)); const rv = sum(rr, (r) => r[4]), pf = sum(rr, (r) => r[5]); return { n: g, Revenue: Math.round(rv), Profit: Math.round(pf), margin: rv ? pf / rv : 0 } })
    const byCat = cats.map((c) => ({ n: c, Profit: Math.round(sum(sales.rows.filter((r) => sales.products[r[3]].c === c && okR(r) && okY(r)), (r) => r[5])) }))
    const pm = {}
    inY.forEach((r) => { const k = sales.products[r[3]].n; pm[k] = pm[k] || { n: k, rev: 0, profit: 0 }; pm[k].rev += r[4]; pm[k].profit += r[5] })
    return { rev, profit, orders: inY.length, monthly, yoy: t24 ? t25 / t24 - 1 : null, byRegion, byCat, top: Object.values(pm).sort((a, b) => b.profit - a.profit).slice(0, 5) }
  }, [reg, cat, yr])
  const minM = Math.min(...d.byRegion.map((r) => r.margin)), maxM = Math.max(...d.byRegion.map((r) => r.margin))
  return (
    <div>
      <div className="filters">
        <Select label="Region" value={reg} onChange={setReg} options={['All', ...sales.regions]} />
        <Select label="Category" value={cat} onChange={setCat} options={['All', ...cats]} />
        <Select label="Year" value={yr} onChange={setYr} options={['All', '2024', '2025']} />
      </div>
      <div className="kpis">
        <Kpi label="Revenue" value={money(d.rev)} />
        <Kpi label="Gross profit" value={money(d.profit)} />
        <Kpi label="Profit margin" value={d.rev ? pct(d.profit / d.rev) : 'n/a'} />
        <Kpi label="Orders" value={num(d.orders)} />
        <Kpi label="YoY growth" value={d.yoy == null ? 'n/a' : (d.yoy >= 0 ? '+' : '') + pct(d.yoy)} sub="2025 vs 2024" />
      </div>
      <div className="charts">
        <ChartBox title="Monthly revenue: 2024 vs 2025">
          <LineChart data={d.monthly}><CartesianGrid vertical={false} /><XAxis dataKey="n" /><YAxis width={44} /><Tooltip {...TT} formatter={(v) => money(v)} /><Legend /><Line type="monotone" dataKey="2024" stroke="#9ca3af" strokeWidth={2.5} dot={false} /><Line type="monotone" dataKey="2025" stroke={COLORS[0]} strokeWidth={2.5} dot={false} /></LineChart>
        </ChartBox>
        <ChartBox title="Revenue by region">
          <BarChart data={d.byRegion}><CartesianGrid vertical={false} /><XAxis dataKey="n" /><YAxis width={44} /><Tooltip {...TT} formatter={(v) => money(v)} /><Bar dataKey="Revenue" fill={COLORS[0]} radius={[4, 4, 0, 0]} /></BarChart>
        </ChartBox>
        <ChartBox title="Profit by category">
          <BarChart data={d.byCat}><CartesianGrid vertical={false} /><XAxis dataKey="n" interval={0} /><YAxis width={44} /><Tooltip {...TT} formatter={(v) => money(v)} /><Bar dataKey="Profit" fill={COLORS[1]} radius={[4, 4, 0, 0]} /></BarChart>
        </ChartBox>
        <div className="card scroll">
          <h4 style={{ margin: '0 0 8px', fontSize: '.88rem' }}>Top 5 products by profit</h4>
          <table>
            <thead><tr><th>Product</th><th className="n">Revenue</th><th className="n">Profit</th><th className="n">Margin</th></tr></thead>
            <tbody>{d.top.map((p) => (<tr key={p.n}><td>{p.n}</td><td className="n">{money(p.rev)}</td><td className="n">{money(p.profit)}</td><td className="n">{pct(p.rev ? p.profit / p.rev : 0)}</td></tr>))}</tbody>
          </table>
          <h4 style={{ margin: '16px 0 8px', fontSize: '.88rem' }}>Margin by region</h4>
          <table>
            <thead><tr><th>Region</th><th className="n">Profit</th><th className="n">Margin</th></tr></thead>
            <tbody>{d.byRegion.map((r) => (<tr key={r.n}><td>{r.n}</td><td className="n">{money(r.Profit)}</td><td className="n" style={{ background: `color-mix(in srgb, ${r.margin === minM ? '#ef4444' : '#22c55e'} ${maxM === minM ? 0 : Math.round(25 * (r.margin === minM ? 1 : (r.margin - minM) / (maxM - minM)))}%, transparent)` }}>{pct(r.margin)}</td></tr>))}</tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Retention explorer (simulated data) ---------------- */
export function RetentionExplorer() {
  const names = Object.keys(retention)
  const [ch, setCh] = useState('All channels')
  const c = retention[ch]
  const curve = c.curve.map((v, k) => ({ n: 'M' + k, [ch]: v, ...(ch !== 'All channels' ? { 'All channels': retention['All channels'].curve[k] } : {}) }))
  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Acquisition channel">
        {names.map((n) => (<button key={n} role="tab" aria-selected={ch === n} className="tab" onClick={() => setCh(n)}>{n}</button>))}
      </div>
      <div className="kpis">
        <Kpi label="Customers" value={num(c.customers)} />
        <Kpi label="Repeat purchase rate" value={c.repeat + '%'} />
        <Kpi label="Month-1 retention" value={c.m1 + '%'} />
        <Kpi label="Month-3 retention" value={c.m3 + '%'} />
        <Kpi label="Month-6 retention" value={c.m6 + '%'} />
        <Kpi label="Orders / customer" value={String(c.orders)} />
        <Kpi label="Revenue / customer" value={money(c.rev, 0)} sub="simulated" />
      </div>
      <div style={{ marginTop: 16 }}>
        <ChartBox title="Retention curve: % of customers active, by months since first purchase" height={260}>
          <LineChart data={curve}><CartesianGrid vertical={false} /><XAxis dataKey="n" /><YAxis width={38} unit="%" /><Tooltip {...TT} formatter={(v) => v + '%'} /><Legend />
            <Line type="monotone" dataKey={ch} stroke={COLORS[0]} strokeWidth={2.5} dot={false} />
            {ch !== 'All channels' ? <Line type="monotone" dataKey="All channels" stroke="#9ca3af" strokeWidth={2} strokeDasharray="5 4" dot={false} /> : null}
          </LineChart>
        </ChartBox>
      </div>
      <div className="card scroll" style={{ marginTop: 16 }}>
        <h4 style={{ margin: '0 0 8px', fontSize: '.88rem' }}>Cohort retention heatmap (% of cohort active in month N)</h4>
        <table className="heat">
          <thead><tr><th>Cohort</th><th className="n">Size</th>{Array.from({ length: 11 }, (_, i) => (<th key={i} style={{ textAlign: 'center' }}>M{i + 1}</th>))}</tr></thead>
          <tbody>{c.cohorts.map((co) => (
            <tr key={co.label}><td>{co.label}</td><td className="n">{co.size}</td>
              {Array.from({ length: 11 }, (_, i) => { const v = co.r[i]; return v === undefined ? <td key={i} /> : <td key={i} style={{ background: `color-mix(in srgb, var(--accent) ${Math.min(100, v * 2.2)}%, transparent)` }}>{v}</td> })}
            </tr>))}</tbody>
        </table>
      </div>
    </div>
  )
}

export const EXPLORERS = {
  swift: { title: 'Swift Dispatch: delivery operations', Comp: SwiftExplorer, data: 'Practice dataset from a project brief (508 orders, Jan to Jun 2026)', note: 'Browser recreation of the Excel dashboard. Filters work like the Excel slicers and update every KPI and chart.', project: 'swift-dispatch-operations-dashboard' },
  sales: { title: 'Sales performance explorer', Comp: SalesExplorer, data: 'Simulated data (1,500 orders, 2024 to 2025)', note: 'Browser version of the Sales Performance Excel dashboard, computed from the same simulated order lines.', project: 'sales-performance-dashboard' },
  retention: { title: 'Customer retention explorer', Comp: RetentionExplorer, data: 'Simulated data (3,500 customers, 2025)', note: 'Compare acquisition channels by retention curve and cohort heatmap.', project: 'customer-retention-analysis' },
}
