import { useState, type CSSProperties } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import { FOOD_MONTHS, FOOD_ZONES, STAPLES, basket, signed } from '../lib/foods'
import { naira } from '../lib/format'
import { useEased } from '../lib/motion'
import { Segmented } from './ui'

const CHOICES: [string, string][] = [
  ['Rice, local short-grain', 'Local rice, 1 kg'], ['Beans, brown', 'Brown beans, 1 kg'], ['Garri, white', 'White garri, 1 kg'], ['Yam tuber', 'Yam, 1 kg'], ['Tomatoes, fresh', 'Tomatoes, 1 kg'], ['Onions, fresh', 'Onions, 1 kg'],
  ['Beef, boneless', 'Beef, 1 kg'], ['Eggs, agric (crate of 30)', 'Eggs, crate of 30'], ['Palm oil (75cl)', 'Palm oil, 75 cl'], ['Bread, sliced (450g)', 'Sliced bread, 450 g'],
]
const MONTH_CHOICES = FOOD_MONTHS.map((m, i) => [String(i), m] as const)

/** Pick foods and a month, and compare what the same basket costs in the six zones. */
export default function BasketLab() {
  const [items, setItems] = useState(STAPLES)
  const [month, setMonth] = useState('5')
  const m = +month
  const zones = FOOD_ZONES.map((name, z) => ({ name, cost: basket(items, m, z), since: 100 * (basket(items, m, z) / basket(items, 0, z) - 1) })).sort((a, b) => b.cost - a.cost)
  const top = zones[0], low = zones[5]
  const gap = useEased(top.cost - low.cost), cheapest = useEased(low.cost)
  const toggle = (n: string) => setItems(l => l.includes(n) ? (l.length > 1 ? l.filter(x => x !== n) : l) : [...l, n])
  const changed = month !== '5' || items.length !== STAPLES.length || items.some(i => !STAPLES.includes(i))

  return (
    <div>
      <div role="group" aria-label="Foods in the basket" className="flex flex-wrap gap-2">
        {CHOICES.map(([n, label]) => {
          const on = items.includes(n)
          return <button key={n} type="button" aria-pressed={on} onClick={() => toggle(n)} className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-[.94rem] transition-colors ${on ? 'border-ink bg-ink font-medium text-on-ink' : 'border-line text-soft hover:border-ink hover:text-ink'}`}>{on && <Check size={15} aria-hidden />}{label}</button>
        })}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <Segmented label="Month" options={MONTH_CHOICES} value={month} onChange={setMonth} />
        <button type="button" disabled={!changed} onClick={() => { setItems(STAPLES); setMonth('5') }} aria-label="Back to the starting basket" className="grid size-10 shrink-0 place-items-center rounded-full transition-colors hover:bg-panel disabled:opacity-35"><RotateCcw size={18} aria-hidden /></button>
      </div>
      <ul className="mt-5 space-y-1" aria-label="Basket cost by zone">
        {zones.map((z, i) => (
          <li key={z.name} className="grid grid-cols-[6.4rem_1fr_4.4rem] items-center gap-2 py-1.5 sm:grid-cols-[7.4rem_1fr_4.8rem] sm:gap-3">
            <span className={`text-[.94rem] leading-tight ${i === 0 || i === 5 ? 'font-semibold' : ''}`}>{z.name}</span>
            <span className="h-6"><span className="bar solid block h-full" style={{ '--bar': `var(--${i === 0 ? 'alert' : i === 5 ? 'data' : 'data-mid'})`, width: `${(96 * z.cost) / top.cost}%` } as CSSProperties} /></span>
            <span className="text-right text-[.96rem] font-semibold">{naira(z.cost)}</span>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="mt-5 border-t border-line pt-5">
        <dl className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-panel px-4 py-3"><dt className="text-[.92rem] text-soft">Cheapest, {low.name}</dt><dd className="mt-0.5 text-[1.5rem] font-semibold leading-tight tracking-tight sm:text-[1.8rem]">{naira(cheapest)}</dd></div>
          <div className="rounded-xl bg-panel px-4 py-3"><dt className="text-[.92rem] text-soft">Extra paid in {top.name}</dt><dd className="mt-0.5 text-[1.5rem] font-semibold leading-tight tracking-tight sm:text-[1.8rem]">{naira(gap)}<span className="block text-[1rem] text-[color-mix(in_srgb,var(--alert)_72%,var(--ink))] sm:ml-2 sm:inline">{signed(100 * (top.cost / low.cost - 1))}</span></dd></div>
        </dl>
        <p className="mt-3 text-[.92rem] text-soft">{m ? `Since December this basket has changed by ${signed(top.since)} in ${top.name} and ${signed(low.since)} in ${low.name}. ` : ''}One of each item, at NBS average prices. Transport and quality are not included.</p>
      </div>
    </div>
  )
}
