import { useMemo, useState } from 'react'
import { MONTHS, ORDERS, SERVICES, ZONES, summarise } from '../lib/deliveries'
import { pct } from '../lib/format'
import { Segmented } from './ui'

type By = 'zone' | 'month' | 'service'
const OPTIONS = [['zone', 'Zone'], ['month', 'Month'], ['service', 'Service']] as const

/** Hero picture: one dot for each of the 508 orders in the Swift Dispatch project. */
export default function DotField() {
  const [by, setBy] = useState<By>('zone')
  const rows = useMemo(() => {
    const keys = by === 'zone' ? ZONES : by === 'service' ? SERVICES : MONTHS
    return keys
      .map((name, i) => ({ name, ...summarise(ORDERS.filter(o => (by === 'month' ? o.month === i + 1 : o[by] === name))) }))
      .sort((a, b) => (by === 'month' ? 0 : b.onTimeRate - a.onTimeRate))
  }, [by])

  return (
    <figure>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <figcaption className="max-w-[22rem] text-[.97rem] leading-snug text-soft">
          Each dot is one of 508 delivery orders from my <span className="text-ink">Swift Dispatch</span> project.
        </figcaption>
        <Segmented label="Group orders by" options={OPTIONS} value={by} onChange={setBy} />
      </div>
      <div className="dot-rows border-t border-line">
        {rows.map(r => (
          <div key={r.name} className="dot-row grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 border-b border-line py-3 sm:grid-cols-[7.2rem_1fr_3.6rem]">
            <span className="font-medium">{r.name}</span>
            <span className="text-right font-semibold sm:order-3">{pct(r.onTimeRate)}</span>
            <div role="img" aria-label={`${r.onTime} on time, ${r.late} late, ${r.failed} failed`} className="col-span-2 flex flex-wrap gap-[3px] sm:col-span-1">
              {Array.from({ length: r.orders }, (_, i) => (
                <span key={i} className={`dot ${i < r.onTime ? 'bg-data' : i < r.onTime + r.late ? 'bg-mid' : 'bg-alert'}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[.95rem] text-soft">
        {[['bg-data', 'On time'], ['bg-mid', 'Late'], ['bg-alert', 'Failed']].map(([c, t]) => (
          <li key={t} className="flex items-center gap-2"><span className={`dot ${c}`} />{t}</li>
        ))}
        <li className="sm:ml-auto">Percentages show on-time rate</li>
      </ul>
    </figure>
  )
}
