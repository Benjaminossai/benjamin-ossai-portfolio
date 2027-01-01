import { useState, type CSSProperties } from 'react'
import data from '../data/mart-sql.json'
import { naira, pct } from '../lib/format'
import { tilt, useEased } from '../lib/motion'
import { Code } from './QueryLab'
import { Segmented } from './ui'

const SHORT: Record<string, string> = { 'Fresh Produce': 'Fresh', 'Dairy & Frozen': 'Dairy', Beverages: 'Drinks', Household: 'Home', Snacks: 'Snacks', 'Personal Care': 'Care' }
const MONTH: Record<string, string> = { '07': 'July', '08': 'August', '09': 'September', '10': 'October', '11': 'November' }
const chip = (on: boolean) => `min-h-10 rounded-full border px-4 text-[.95rem] transition-[background-color,border-color,transform] active:scale-95 ${on ? 'border-ink bg-ink font-medium text-on-ink' : 'border-line hover:border-ink'}`
const total = data.items[0].rows[0][0] as number

/** 3D bars. Point at, tap or tab to a bar to read it. */
function Bars({ rows, percent }: { rows: [string, number][]; percent: boolean }) {
  const [on, set] = useState(0)
  const top = Math.max(...rows.map(r => r[1]))
  const pick = rows[on]
  return (
    <div>
      <ul className="space-y-2">
        {rows.map(([name, value], i) => (
          <li key={name} className="turn-in" style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'backwards' }}>
            <button type="button" aria-pressed={i === on} onClick={() => set(i)} onPointerEnter={() => set(i)} onFocus={() => set(i)}
              className={`block w-full rounded-xl px-2 py-1.5 text-left transition-[background-color,translate] duration-300 ${i === on ? 'translate-x-1 bg-panel' : ''}`}>
              <span className="flex justify-between gap-3"><span className="font-medium">{name}</span><span className="font-semibold tabular-nums">{percent ? pct(value) : naira(value)}</span></span>
              <span className="mt-2.5 block pr-2"><span className="solid grow-x block h-3.5" style={{ width: `${(100 * value) / top}%`, '--bar': i === on ? 'var(--data)' : 'var(--data-mid)', animationDelay: `${120 + i * 80}ms` } as CSSProperties} /></span>
            </button>
          </li>
        ))}
      </ul>
      {!percent && <p aria-live="polite" className="mt-4 text-[.98rem] text-soft"><span className="font-semibold text-ink">{pick[0]}</span> is {pct((100 * pick[1]) / total)} of all revenue.</p>}
    </div>
  )
}

/** Pick a question, watch the query write itself, then explore the answer. */
export function MartQueries() {
  const [at, set] = useState(1)
  const q = data.items[at]
  const rows = q.rows.map(r => [q.key === 'months' ? MONTH[r[0] as string] : String(r[0]), r[1] as number] as [string, number])
  return (
    <div>
      <div role="group" aria-label="Choose a question" className="flex flex-wrap gap-2">
        {data.items.map((i, n) => <button key={i.key} type="button" aria-pressed={n === at} onClick={() => set(n)} className={chip(n === at)}>{i.label}</button>)}
      </div>
      <div key={q.key} className="mt-5 space-y-5">
        <p aria-live="polite" className="font-semibold leading-snug">{q.question}</p>
        <Code sql={q.sql} />
        <p className="leading-relaxed text-soft">{q.why}</p>
        {q.key === 'totals' ? (
          <dl className="grid gap-3 [perspective:900px] sm:grid-cols-3">
            {[['Revenue', naira(q.rows[0][0] as number)], ['Profit', naira(q.rows[0][1] as number)], ['Margin', pct(q.rows[0][2] as number)]].map(([k, v], i) => (
              <div key={k} onPointerMove={tilt} className="tilts turn-in rounded-2xl bg-panel p-4" style={{ animationDelay: `${i * 110}ms`, animationFillMode: 'backwards' }}><dt className="text-soft">{k}</dt><dd className="text-[1.5rem] font-semibold leading-tight tracking-tight">{v}</dd></div>
            ))}
          </dl>
        ) : <Bars rows={rows} percent={q.key === 'thin'} />}
      </div>
    </div>
  )
}

function Plate({ name, rows, on, turn, children }: { name: string; rows: string; on: boolean; turn: number; children: React.ReactNode }) {
  return (
    <div className="transition-[transform,margin] duration-700 ease-[cubic-bezier(.2,.85,.2,1)]" style={{ transform: on ? 'none' : `rotateX(24deg) rotateY(${turn}deg)`, marginBlock: on ? 2 : 12 }}>
      <div onPointerMove={tilt} className={`tilts rounded-2xl border bg-raise p-4 shadow-[var(--near)] transition-colors duration-500 ${on ? 'border-data' : 'border-line'}`}>
        <p className="flex justify-between gap-3 text-[.92rem] text-soft"><span className="font-semibold text-ink">{name}</span><span>{rows}</span></p>
        <div className="mt-2 flex flex-wrap gap-2 font-code text-[.84rem]">{children}</div>
      </div>
    </div>
  )
}
const Key = ({ on, children }: { on: boolean; children: React.ReactNode }) => <span className={`rounded-lg px-2.5 py-1 transition-[background-color,color] duration-500 ${on ? 'bg-data text-bg' : 'bg-panel'}`}>{children}</span>
const Field = ({ children }: { children: React.ReactNode }) => <span className="rounded-lg bg-panel px-2.5 py-1">{children}</span>

/** Three tables in space that snap together on their matching IDs. */
export function JoinLab() {
  const [at, setAt] = useState(0), [on, setOn] = useState(false)
  const r = data.join[at]
  return (
    <div>
      <div role="group" aria-label="Choose a sales line" className="mb-3 flex flex-wrap gap-2">
        {data.join.map((j, i) => <button key={j.line} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={chip(i === at)}>{j.line}</button>)}
      </div>
      <div className="[perspective:900px]">
        <Plate name="products" rows={`${data.counts.products} rows`} on={on} turn={-12}><Key on={on}>{r.productId}</Key><Field>{r.product}</Field><Field>{naira(r.price)}</Field></Plate>
        <Plate name="sales" rows={`${data.counts.sales} rows`} on={on} turn={12}><Field>{r.line}</Field><Key on={on}>{r.productId}</Key><Key on={on}>{r.storeId}</Key><Field>qty {r.qty}</Field><Field>{r.discount}% off</Field></Plate>
        <Plate name="stores" rows={`${data.counts.stores} rows`} on={on} turn={-12}><Key on={on}>{r.storeId}</Key><Field>{r.store}</Field></Plate>
      </div>
      <button type="button" aria-pressed={on} onClick={() => setOn(!on)} className="mt-4 min-h-12 w-full rounded-full bg-ink px-6 font-semibold text-on-ink transition-[background-color,transform] hover:bg-data active:scale-[.98]">{on ? 'Separate the tables' : 'JOIN the tables'}</button>
      <div aria-live="polite" className="mt-4 min-h-[5.5rem]">
        {on ? <p key={at} className="turn-in text-[1.05rem] leading-snug">One complete sale: <strong>{r.qty} × {r.product}</strong> in {r.store}, <strong className="text-data">{naira(r.revenue)}</strong> after discount.</p>
          : <p className="text-soft">The sales table holds only IDs. JOIN them to see what was sold, where and for how much.</p>}
      </div>
    </div>
  )
}

/** Move the line and see which categories HAVING keeps. */
export function HavingLab() {
  const [line, set] = useState(20)
  const kept = data.categories.filter(c => c.margin < line)
  const count = useEased(kept.length)
  return (
    <div>
      <label className="block font-semibold" htmlFor="having">Keep categories with a margin below {line}%</label>
      <input id="having" type="range" className="slider" min={5} max={45} value={line} onChange={e => set(+e.target.value)} style={{ '--p': `${((line - 5) / 40) * 100}%` } as CSSProperties} />
      <pre className="overflow-x-auto rounded-2xl bg-panel p-4 font-code text-[.86rem]"><code>HAVING margin_pct &lt; <strong className="text-data">{line}</strong>;</code></pre>
      <ul className="mt-5 grid h-56 grid-cols-6 items-end gap-2 border-b border-line [perspective:900px] sm:gap-4">
        {data.categories.map(c => {
          const keep = c.margin < line
          return (
            <li key={c.name} className="flex h-full flex-col justify-end pr-2 text-center">
              <span className={`mb-3 text-[.82rem] font-semibold transition-opacity ${keep ? '' : 'opacity-50'}`}>{pct(c.margin)}</span>
              <span className={`solid block transition-[translate,opacity] duration-500 ${keep ? '-translate-y-1.5' : 'opacity-40'}`} style={{ height: `${(c.margin / 45) * 85}%`, '--bar': keep ? 'var(--data)' : 'var(--data-mid)' } as CSSProperties} />
            </li>
          )
        })}
      </ul>
      <ul aria-hidden className="mt-2 grid grid-cols-6 gap-2 text-center text-[.74rem] leading-tight text-soft sm:gap-4 sm:text-[.86rem]">{data.categories.map(c => <li key={c.name}>{SHORT[c.name]}</li>)}</ul>
      <p aria-live="polite" className="mt-4 text-soft">{Math.round(count)} of {data.categories.length} categories kept{kept.length ? `: ${kept.map(c => c.name).join(', ')}.` : '.'}</p>
    </div>
  )
}

const MODES = [['join', 'JOIN'], ['queries', 'Queries'], ['having', 'HAVING']] as const
/** The three tools in one card, for the home page. */
export default function MartLab() {
  const [mode, set] = useState<(typeof MODES)[number][0]>('join')
  return (
    <div>
      <div className="mb-5"><Segmented label="Choose a tool" options={MODES} value={mode} onChange={set} /></div>
      <div key={mode} className="turn-in">{mode === 'join' ? <JoinLab /> : mode === 'queries' ? <MartQueries /> : <HavingLab />}</div>
    </div>
  )
}
