import { useState } from 'react'
import { CITYMART } from '../data/projects'
import { naira, nairaShort, pct } from '../lib/format'
import { Bars, Columns } from './charts'
import { Segmented } from './ui'

type View = 'store' | 'category' | 'product' | 'month' | 'weekday'
const VIEWS = [['store', 'Store'], ['category', 'Category'], ['product', 'Top products'], ['month', 'Month'], ['weekday', 'Weekday']] as const
const NOTES: Record<View, string> = {
  store: 'Ikeja and Lekki together bring in 57% of revenue.',
  category: 'Switch to margin: the ranking changes completely.',
  product: 'Four of the five best sellers are household goods.',
  month: 'Full months only. December stops on the 14th, so it is left out.',
  weekday: 'Saturday and Sunday are the two strongest days.',
}

export default function CityMartExplorer() {
  const [view, setView] = useState<View>('category')
  const [measure, setMeasure] = useState<'revenue' | 'margin'>('revenue')
  const [picked, setPicked] = useState('')
  const margin = view === 'category' && measure === 'margin'
  const data = CITYMART[view].map(([name, revenue, m]) => ({ name, value: margin ? m! : revenue }))
  if (margin) data.sort((a, b) => b.value - a.value)
  const row = CITYMART[view].find(r => r[0] === picked)
  const props = { data, format: margin ? pct : nairaShort, label: margin ? 'Profit margin' : 'Revenue', selected: picked, onSelect: (n: string) => setPicked(n === picked ? '' : n) }

  return (
    <div className="rounded-3xl bg-panel p-4 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented label="Break revenue down by" options={VIEWS} value={view} onChange={v => { setView(v); setPicked('') }} />
        {view === 'category' && <Segmented label="Measure" options={[['revenue', 'Revenue'], ['margin', 'Margin']] as const} value={measure} onChange={setMeasure} />}
      </div>
      <div className="mt-5 grid gap-6 rounded-2xl border border-line bg-raise p-5 sm:p-7 lg:grid-cols-[1fr_15rem]">
        {view === 'month' || view === 'weekday' ? <Columns {...props} /> : <Bars {...props} />}
        <div aria-live="polite" className="flex flex-col justify-center border-line max-lg:border-t max-lg:pt-5 lg:border-l lg:pl-7">
          {row ? (<>
            <p className="text-soft">{row[0]}</p>
            <p className="text-3xl font-semibold tracking-tight">{naira(row[1])}</p>
            <p className="mt-1 text-soft">{pct((100 * row[1]) / CITYMART.total)} of total revenue{row[2] ? `, at a ${pct(row[2])} margin` : ''}</p>
          </>) : (<>
            <p className="text-lg font-medium leading-snug">{NOTES[view]}</p>
            <p className="mt-2 text-soft">Select a bar for its exact figure.</p>
          </>)}
        </div>
      </div>
    </div>
  )
}
