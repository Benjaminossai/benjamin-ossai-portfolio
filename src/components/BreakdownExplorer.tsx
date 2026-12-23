import { useState } from 'react'
import raw from '../data/dashboards.json'
import { naira, nairaShort, pct } from '../lib/format'
import { Bars, Trend } from './charts'
import { Segmented } from './ui'

interface View { label: string; unit: string; measure: string; note: string; trend?: boolean; rows: [string, number][] }
const FORMAT: Record<string, (n: number) => string> = { pct, money: nairaShort, min: n => `${Math.round(n)} min`, x: n => `${n.toFixed(1)}x`, hours: n => `${Math.round(n)} h` }
const EXACT: Record<string, (n: number) => string> = { ...FORMAT, money: naira, x: n => `${n.toFixed(2)}x`, hours: n => `${Math.round(n)} hours` }

/** Web version of the main breakdowns in an Excel project. Figures are exported from the same data. */
export default function BreakdownExplorer({ slug }: { slug: string }) {
  const views = (raw as unknown as Record<string, View[]>)[slug]
  const [name, setName] = useState(views[0].label)
  const [picked, setPicked] = useState('')
  const v = views.find(x => x.label === name)!, row = v.rows.find(r => r[0] === picked)
  const chart = { data: v.rows.map(([n, value]) => ({ name: n, value })), format: FORMAT[v.unit], label: v.measure, selected: picked, onSelect: (n: string) => setPicked(n === picked ? '' : n) }
  return (
    <div className="rounded-3xl bg-panel p-4 sm:p-7">
      <Segmented label="Choose a view" options={views.map(x => [x.label, x.label] as const)} value={name} onChange={n => { setName(n); setPicked('') }} />
      <div className="mt-5 grid gap-6 rounded-2xl border border-line bg-raise p-5 sm:p-7 lg:grid-cols-[1fr_15rem]">
        {v.trend ? <Trend {...chart} selected={undefined} onSelect={undefined} /> : <Bars {...chart} />}
        <div aria-live="polite" className="flex flex-col justify-center border-line max-lg:border-t max-lg:pt-5 lg:border-l lg:pl-7">
          {row ? <><p className="text-soft">{row[0]}</p><p className="text-3xl font-semibold tracking-tight">{EXACT[v.unit](row[1])}</p><p className="mt-1 text-soft">{v.measure}</p></>
            : <><p className="text-lg font-medium leading-snug">{v.note}</p>{!v.trend && <p className="mt-2 text-soft">Select a bar for its figure.</p>}</>}
        </div>
      </div>
    </div>
  )
}
