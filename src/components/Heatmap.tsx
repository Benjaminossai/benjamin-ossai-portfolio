import { useState } from 'react'
import { MONTHS, ORDERS, ZONES, summarise, type Order } from '../lib/deliveries'
import { pct } from '../lib/format'
import { Segmented } from './ui'

type Metric = 'onTimeRate' | 'failedRate' | 'orders'
const METRICS = [['onTimeRate', 'On time'], ['failedRate', 'Failed'], ['orders', 'Orders']] as const

/** Zone by month grid. Point at, tap or tab to a cell to read it. */
export default function Heatmap({ rows = ORDERS }: { rows?: Order[] }) {
  const [metric, setMetric] = useState<Metric>('onTimeRate')
  const [at, setAt] = useState<[number, number]>([1, 0])
  const grid = ZONES.map(z => MONTHS.map((_, m) => summarise(rows.filter(o => o.zone === z && o.month === m + 1))))
  const top = Math.max(1, ...grid.flat().map(c => c[metric]))
  const c = grid[at[0]][at[1]], tone = metric === 'failedRate' ? 'alert' : 'data'
  const say = !c.orders ? 'No orders match.' : metric === 'onTimeRate' ? `${c.onTime} of ${c.orders - c.failed} delivered orders arrived on time.` : metric === 'failedRate' ? `${c.failed} of ${c.orders} orders failed.` : `${c.orders} orders were dispatched.`

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Segmented label="Heatmap measure" options={METRICS} value={metric} onChange={setMetric} />
        <p aria-live="polite" className="min-h-[3em] flex-1 basis-56 text-[.98rem] leading-snug sm:min-h-0"><span className="font-semibold">{ZONES[at[0]]}, {MONTHS[at[1]]}.</span> <span className="text-soft">{say}</span></p>
      </div>
      <div className="grid grid-cols-[4.6rem_repeat(6,minmax(0,1fr))] gap-1 sm:grid-cols-[7.4rem_repeat(6,minmax(0,1fr))] sm:gap-1.5">
        <span />{MONTHS.map(m => <span key={m} className="pb-1 text-center text-[.9rem] text-soft">{m}</span>)}
        {ZONES.map((z, r) => [
          <span key={z} className="self-center pr-1 text-[.86rem] font-medium leading-tight sm:text-[.98rem]">{z}</span>,
          ...grid[r].map((cell, m) => {
            const k = cell.orders ? cell[metric] / top : 0, on = at[0] === r && at[1] === m
            return (
              <button key={z + m} type="button" onPointerEnter={() => setAt([r, m])} onFocus={() => setAt([r, m])} onClick={() => setAt([r, m])}
                aria-label={`${z}, ${MONTHS[m]}: ${metric === 'orders' ? cell.orders : pct(cell[metric])}`}
                className={`h-12 rounded-lg text-[.86rem] font-semibold transition-[background-color,transform,box-shadow] duration-300 sm:h-14 sm:rounded-xl sm:text-[.98rem] ${on ? 'z-10 scale-[1.07] shadow-[0_0_0_2.5px_var(--ink)]' : ''}`}
                style={{ background: `color-mix(in srgb, var(--${tone}) ${Math.round(8 + k * 92)}%, var(--panel))`, color: k > 0.52 ? 'var(--bg)' : 'var(--ink)' }}>
                {cell.orders ? (metric === 'orders' ? cell.orders : Math.round(cell[metric]) + '%') : ''}
              </button>
            )
          }),
        ])}
      </div>
    </div>
  )
}
