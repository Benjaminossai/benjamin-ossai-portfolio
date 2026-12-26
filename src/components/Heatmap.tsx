import { useState, type CSSProperties } from 'react'
import { MONTHS, ORDERS, ZONES, summarise, type Order } from '../lib/deliveries'
import Skyline from './Skyline'
import { Segmented } from './ui'

type Metric = 'onTimeRate' | 'failedRate' | 'orders'
const METRICS = [['onTimeRate', 'On time'], ['failedRate', 'Failed'], ['orders', 'Orders']] as const

/** Share of colour (%) at which the text flips so it always passes 4.5:1. [light theme, dark theme] */
const FLIP = { data: [75, 67], alert: [101, 69] }

/** Zone by month grid. Point at, tap or tab to a cell to read it. */
export default function Heatmap({ rows = ORDERS, start = 'city' }: { rows?: Order[]; start?: 'flat' | 'city' }) {
  const [metric, setMetric] = useState<Metric>('onTimeRate')
  const [view, setView] = useState(start)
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
      <div className="mb-4 flex justify-end"><Segmented label="View" options={[['flat', 'Flat'], ['city', '3D']] as const} value={view} onChange={setView} /></div>
      {view === 'city' ? <Skyline at={at} pick={(r, m) => setAt([r, m])} tone={tone} grid={grid.map((row, r) => row.map((cell, m) => {
        const text = !cell.orders ? '' : metric === 'orders' ? String(cell.orders) : `${Math.round(cell[metric])}%`
        return { size: cell.orders ? cell[metric] / top : 0, text, name: `${ZONES[r]}, ${MONTHS[m]}: ${text || 'no orders'}` }
      }))} /> : <div className="grid grid-cols-[4.6rem_repeat(6,minmax(0,1fr))] gap-1 sm:grid-cols-[7.4rem_repeat(6,minmax(0,1fr))] sm:gap-1.5">
        <span />{MONTHS.map(m => <span key={m} className="pb-1 text-center text-[.9rem] text-soft">{m}</span>)}
        {ZONES.map((z, r) => [
          <span key={z} className="self-center pr-1 text-[.86rem] font-medium leading-tight sm:text-[.98rem]">{z}</span>,
          ...grid[r].map((cell, m) => {
            const mix = Math.round(8 + (cell.orders ? cell[metric] / top : 0) * 92), on = at[0] === r && at[1] === m
            const text = metric === 'orders' ? cell.orders : Math.round(cell[metric]) + '%'
            return (
              <button key={z + m} type="button" onPointerEnter={() => setAt([r, m])} onFocus={() => setAt([r, m])} onClick={() => setAt([r, m])}
                aria-label={`${z}, ${MONTHS[m]}: ${cell.orders ? text : 'no orders'}`}
                className={`heat h-12 rounded-lg text-[.86rem] font-semibold sm:h-14 sm:rounded-xl sm:text-[.98rem] ${on ? 'z-10 scale-[1.07] shadow-[0_0_0_2.5px_var(--ink)]' : ''}`}
                style={{ background: `color-mix(in srgb, var(--${tone}) ${mix}%, var(--panel))`, transition: `background-color .4s ${(r + m) * 26}ms, transform .3s, box-shadow .3s`, '--on-light': mix > FLIP[tone][0] ? '#fff' : '#000', '--on-dark': mix > FLIP[tone][1] ? '#000' : '#fff' } as CSSProperties}>
                {cell.orders ? text : ''}
              </button>
            )
          }),
        ])}
      </div>}
    </div>
  )
}
