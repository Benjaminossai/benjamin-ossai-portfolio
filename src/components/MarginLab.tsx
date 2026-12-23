import { useState, type CSSProperties } from 'react'
import { RotateCcw } from 'lucide-react'
import { CITYMART, CITYMART_PROFIT as PROFIT } from '../data/projects'
import { naira, pct } from '../lib/format'
import { useEased } from '../lib/motion'

const BASE = CITYMART.profit

/** What-if tool on the CityMart totals: change one category's margin and see the effect on profit. */
export default function MarginLab() {
  const [pick, setPick] = useState('Fresh Produce')
  const [target, setTarget] = useState(18)
  const row = CITYMART.category.find(c => c[0] === pick)!
  const now = (100 * PROFIT[pick]) / row[1]
  const profit = BASE - PROFIT[pick] + (row[1] * target) / 100
  const eased = useEased(profit), change = useEased(profit - BASE)
  const widest = Math.max(...CITYMART.category.map(c => c[1]))
  const choose = (name: string) => { setPick(name); setTarget(name === 'Fresh Produce' ? 18 : Math.round((100 * PROFIT[name]) / CITYMART.category.find(c => c[0] === name)![1]) + 5) }

  return (
    <div>
      <div role="group" aria-label="Choose a category" className="space-y-1">
        {CITYMART.category.map(([name, revenue]) => {
          const on = name === pick, m = PROFIT[name] / revenue
          return (
            <button key={name} type="button" aria-pressed={on} onClick={() => choose(name)} className={`grid w-full grid-cols-[6.4rem_1fr_3.1rem] items-center gap-2 sm:gap-3 rounded-xl px-2 py-2 text-left transition-colors sm:grid-cols-[8.4rem_1fr_3.6rem] ${on ? 'bg-panel' : 'hover:bg-panel'}`}>
              <span className={`text-[.94rem] leading-tight ${on ? 'font-semibold' : ''}`}>{name}</span>
              <span className="relative h-6 rounded-md" style={{ width: `${(100 * revenue) / widest}%`, background: 'color-mix(in srgb, var(--data-mid) 55%, transparent)' }}>
                <span className="bar absolute inset-y-0 left-0 rounded-md bg-data" style={{ width: `${m * 100}%` }} />
                {on && <span className="absolute -inset-y-1 w-[3px] -translate-x-1/2 rounded-full bg-alert" style={{ left: `${target}%` }} />}
              </span>
              <span className="text-right text-[.96rem] font-semibold">{pct(m * 100)}</span>
            </button>
          )
        })}
      </div>
      <p className="mt-2 px-2 text-[.92rem] text-soft">Bar length is revenue. The filled part is actual profit. The red line marks your scenario.</p>
      <div className="mt-5 border-t border-line pt-5">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="margin" className="font-semibold">What if {pick} earned {/^(8|11|18)$/.test(String(target)) ? 'an' : 'a'} {target}% margin?</label>
          <button type="button" onClick={() => setTarget(Math.round(now))} aria-label="Back to the actual margin" className="grid size-10 shrink-0 place-items-center rounded-full transition-colors hover:bg-panel"><RotateCcw size={18} aria-hidden /></button>
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-panel px-4 py-3"><dt className="flex items-center gap-2 text-[.92rem] text-soft"><span aria-hidden className="size-2.5 rounded-[3px] bg-data" />Actual</dt><dd className="mt-0.5 text-[1.5rem] font-semibold leading-tight tracking-tight">{pct(now)}<span className="block text-[.88rem] font-normal tracking-normal text-soft">from the sales data</span></dd></div>
          <div className="rounded-xl border border-line px-4 py-3"><dt className="flex items-center gap-2 text-[.92rem] text-soft"><span aria-hidden className="h-3.5 w-[3px] rounded-full bg-alert" />Scenario</dt><dd className="mt-0.5 text-[1.5rem] font-semibold leading-tight tracking-tight">{target}%<span className="block text-[.88rem] font-normal tracking-normal text-soft">adjustable below</span></dd></div>
        </dl>
        <input id="margin" type="range" min={0} max={50} value={target} onChange={e => setTarget(+e.target.value)} className="slider" style={{ '--p': `${target * 2}%` } as CSSProperties} />
        <div className="mt-2 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div><p className="text-[.95rem] text-soft">Scenario total profit</p><p className="text-[2.1rem] font-semibold leading-none tracking-tight sm:text-[2.6rem]">{naira(eased)}</p></div>
          <p className={`text-lg font-semibold ${change < 0 ? 'text-alert' : 'text-data'}`}>{change < 0 ? '−' : '+'}{naira(Math.abs(change))}</p>
          <p className="text-[.95rem] text-soft">Overall margin <span className="font-semibold text-ink">{pct((100 * eased) / CITYMART.total)}</span>, actual {pct((100 * BASE) / CITYMART.total)}</p>
        </div>
        <p className="mt-3 text-[.92rem] text-soft">Actual total profit is {naira(BASE)}. The scenario assumes sales stay the same after a price or cost change.</p>
      </div>
    </div>
  )
}
