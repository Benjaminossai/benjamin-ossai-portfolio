import { useState, type CSSProperties } from 'react'
import projects from '../data/sql.json'
import { naira } from '../lib/format'

/** [short button label, position of the question in the data] */
const DELIVERY = [['Money made', 3], ['Top rider', 4], ['Top city', 5], ['Money lost', 6], ['March v January', 7], ['Top item', 11]] as const
const MONEY = /amount|money|sales/

type Cell = string | number
export function Output({ columns, rows }: { columns: string[]; rows: Cell[][] }) {
  const show = (v: Cell, c: string) => (typeof v === 'number' && MONEY.test(c) ? naira(v) : v)
  const last = columns.length - 1
  const chart = rows.length > 1 && columns.length === 2 && rows.every(r => typeof r[1] === 'number')
  if (chart) {
    const top = Math.max(...rows.map(r => r[1] as number))
    return (
      <ul className="space-y-3.5" aria-label={`${columns[0]} by ${columns[1]}`}>
        {rows.map((r, i) => (
          <li key={r[0]} className="turn-in grid grid-cols-[5.2rem_1fr_auto] items-center gap-x-4" style={{ animationDelay: `${i * 90}ms`, animationFillMode: 'backwards' }}>
            <span className="font-medium">{r[0]}</span>
            <span className="pr-2"><span className="solid grow-x block h-4" style={{ width: `${(100 * (r[1] as number)) / top}%`, '--bar': i ? 'var(--data-mid)' : 'var(--data)', animationDelay: `${150 + i * 90}ms` } as CSSProperties} /></span>
            <span className="text-right font-semibold tabular-nums">{show(r[1], columns[1])}</span>
          </li>
        ))}
      </ul>
    )
  }
  if (rows.length === 1 && columns.length === 1) return <p className="turn-in text-[clamp(2.4rem,6vw,3.6rem)] font-semibold leading-none tracking-tight text-data">{show(rows[0][0], columns[0])}</p>
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Query output">
      <table className="w-full text-left text-[.92rem]">
        <thead><tr>{columns.map(c => <th key={c} className="border-b border-line py-2 pr-4 font-code text-[.8rem] font-medium text-soft">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="turn-in" style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'backwards' }}>{r.map((v, n) => <td key={n} className={`whitespace-nowrap border-b border-line py-1.5 pr-4 tabular-nums ${n === last ? 'font-medium' : ''}`}>{show(v, columns[n])}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

export function Code({ sql }: { sql: string }) {
  return (
    <pre className="overflow-x-auto rounded-2xl bg-panel p-4 font-code text-[.84rem] leading-relaxed" tabIndex={0}><code>
      {sql.split('\n').map((l, i) => <span key={i} className="code-line block" style={{ animationDelay: `${i * 80}ms` }}>{l}</span>)}
    </code></pre>
  )
}

/** Pick a question and watch its query write itself, then answer. */
export default function QueryLab() {
  const [at, setAt] = useState(0)
  const q = projects[1].items[DELIVERY[at][1]]
  return (
    <div>
      <div role="group" aria-label="Choose a question" className="flex flex-wrap gap-2">
        {DELIVERY.map(([label], i) => <button key={label} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`min-h-10 rounded-full border px-4 text-[.95rem] transition-[background-color,border-color,transform] active:scale-95 ${i === at ? 'border-ink bg-ink font-medium text-on-ink' : 'border-line hover:border-ink'}`}>{label}</button>)}
      </div>
      <div key={at} aria-live="polite" className="mt-5 space-y-5">
        <p className="font-semibold leading-snug">{q.question}</p>
        <Code sql={q.sql} />
        <Output columns={q.columns} rows={q.rows as Cell[][]} />
      </div>
    </div>
  )
}
