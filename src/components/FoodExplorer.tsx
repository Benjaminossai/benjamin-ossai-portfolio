import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { FLAT, FOODS, FOOD_CATEGORIES, FOOD_MONTHS, FOOD_ZONES, change, food, mean, price, signed, type Against, type Food } from '../lib/foods'
import { naira } from '../lib/format'
import { Bars, Trend } from './charts'
import { Segmented, btn } from './ui'

const MONTH_CHOICES = FOOD_MONTHS.map((m, i) => [String(i), m] as const)
const AGAINST = [['month', 'Last month'], ['year', 'Last year'], ['start', 'Since December']] as const
const FULL = ['December 2025', 'January 2026', 'February 2026', 'March 2026', 'April 2026', 'May 2026']

function Pick({ id, label, value, options, onChange }: { id: string; label: string; value: string; options: [string, string][]; onChange: (v: string) => void }) {
  return (
    <div className="min-w-0 flex-1 basis-44">
      <label htmlFor={id} className="mb-1.5 block text-[.94rem] text-soft">{label}</label>
      <div className="relative">
        <select id={id} value={value} onChange={e => onChange(e.target.value)} className="h-12 w-full appearance-none rounded-xl border border-line bg-raise pl-4 pr-10 text-base transition-colors hover:border-ink">
          {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select>
        <ChevronDown size={18} aria-hidden className="pointer-events-none absolute right-3.5 top-3.5 text-soft" />
      </div>
    </div>
  )
}

/** Changes as bars: red for dearer, blue for cheaper. Each bar selects its food. */
function Moves({ title, rows, picked, onPick }: { title: string; rows: [Food, number][]; picked: string; onPick: (n: string) => void }) {
  const top = Math.max(0.01, ...rows.map(r => Math.abs(r[1])))
  return (
    <section className="rounded-2xl border border-line bg-raise p-5 sm:p-6">
      <h3 className="mb-3 text-xl">{title}</h3>
      {rows.map(([f, v]) => (
        <button key={f.n} type="button" aria-pressed={picked === f.n} onClick={() => onPick(f.n)} className={`-mx-2 grid w-[calc(100%+1rem)] grid-cols-[1fr_4.4rem] items-center gap-x-3 rounded-xl px-2 py-2 text-left transition-colors ${picked === f.n ? 'bg-panel' : 'hover:bg-panel'}`}>
          <span className={`text-[.97rem] leading-tight ${picked === f.n ? 'font-semibold' : ''}`}>{f.n}</span>
          <span className="text-right text-[.97rem] font-semibold">{signed(v)}</span>
          <span className="col-span-2 mt-1.5 h-2"><span className={`bar block h-full min-w-[3px] rounded-full ${v >= 0 ? 'bg-alert' : 'bg-data'}`} style={{ width: `${(100 * Math.abs(v)) / top}%` }} /></span>
        </button>
      ))}
    </section>
  )
}

export default function FoodExplorer() {
  const [month, setMonth] = useState('5'), [against, setAgainst] = useState<Against>('month')
  const [category, setCategory] = useState(''), [place, setPlace] = useState('-1'), [name, setName] = useState('Tomatoes, fresh')
  const m = +month, zone = +place, f = food(name)
  const rows = FOODS.filter(x => !category || x.c === category).map(x => [x, change(x, m, against, zone)] as [Food, number | null]).filter((r): r is [Food, number] => r[1] !== null).sort((a, b) => b[1] - a[1])
  const up = rows.filter(r => r[1] > FLAT).length, down = rows.filter(r => r[1] < -FLAT).length
  const filtered = month !== '5' || against !== 'month' || category || zone >= 0 || name !== 'Tomatoes, fresh'
  const reset = () => { setMonth('5'); setAgainst('month'); setCategory(''); setPlace('-1'); setName('Tomatoes, fresh') }
  const shown = Math.min(6, Math.ceil(rows.length / 2)), low = rows.slice(-shown).reverse()
  const where = zone < 0 ? 'Nigeria' : FOOD_ZONES[zone], card = 'rounded-2xl border border-line bg-raise p-5 sm:p-6'
  const why = !rows.length ? (against === 'year' && zone >= 0 ? 'NBS publishes no year-ago prices by zone. Pick Nigeria or another comparison.' : 'December is the first month of zone data, so there is no earlier month. Pick a later month.')
    : against === 'start' && !m ? 'December is the starting point, so nothing has changed yet. Pick a later month.' : ''

  return (
    <div className="rounded-3xl bg-panel p-4 sm:p-7">
      <div className="flex flex-wrap items-center gap-3 [&_[role=group]]:bg-raise">
        <Segmented label="Month" options={MONTH_CHOICES} value={month} onChange={setMonth} />
        <Segmented label="Compare with" options={AGAINST} value={against} onChange={setAgainst} />
      </div>
      <div className="mt-4 flex flex-wrap items-end gap-3">
        <Pick id="fd-place" label="Place" value={place} onChange={setPlace} options={[['-1', 'All of Nigeria'], ...FOOD_ZONES.map((z, i) => [String(i), z] as [string, string])]} />
        <Pick id="fd-category" label="Category" value={category} onChange={setCategory} options={[['', 'All categories'], ...FOOD_CATEGORIES.map(c => [c, c] as [string, string])]} />
        <Pick id="fd-food" label="Food" value={name} onChange={setName} options={FOODS.map(x => [x.n, x.n] as [string, string])} />
        <button type="button" onClick={reset} disabled={!filtered} className={`${btn.line} disabled:cursor-default disabled:opacity-40 disabled:hover:border-line`}>Reset</button>
      </div>

      <dl aria-live="polite" className="my-6 grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
        {[['Foods that cost more', rows.length ? `${up} of ${rows.length}` : 'No data'], ['Foods that cost less', rows.length ? `${down} of ${rows.length}` : 'No data'], ['Average change', rows.length ? signed(mean(rows.map(r => r[1]))) : 'No data'], [`${name}, ${FOOD_MONTHS[m]}`, naira(price(f, m, zone))]].map(([k, v], i) => (
          <div key={i}><dt className="text-[.95rem] text-soft">{k}</dt><dd className="text-[1.65rem] font-semibold leading-tight tracking-tight sm:text-3xl">{v}</dd></div>
        ))}
      </dl>
      {why && <p className="mb-5 text-[.97rem] text-alert">{why}</p>}
      {!why && !category && against === 'year' && rows.length < 42 && <p className="mb-5 text-[.97rem] text-soft">15 foods have no December 2024 price, so they are left out here.</p>}

      <div className="grid gap-4 lg:grid-cols-2">
        {!why && <>
          <Moves title="Largest increases" rows={rows.slice(0, shown)} picked={name} onPick={setName} />
          <Moves title={low[0][1] < -FLAT ? 'Largest falls' : 'Smallest increases (own scale)'} rows={low} picked={name} onPick={setName} />
        </>}
        <section className={card}>
          <h3 className="text-xl">{name}</h3>
          <p className="mb-2 mt-1 text-[.97rem] text-soft">Average price in {where}{f.u ? `, ${f.u}` : ''}</p>
          <Trend data={FOOD_MONTHS.map((n, i) => ({ name: n, value: price(f, i, zone) }))} format={naira} label="Price" />
        </section>
        <section className={card}>
          <h3 className="text-xl">Price by zone</h3>
          <p className="mb-4 mt-1 text-[.97rem] text-soft">{name}, {FULL[m]}. Select a zone to filter.</p>
          <Bars data={FOOD_ZONES.map((z, i) => ({ name: z, value: f.z[i][m] })).sort((a, b) => b.value - a.value)} format={naira} label="Price" selected={zone < 0 ? '' : where} onSelect={z => setPlace(p => String(FOOD_ZONES.indexOf(z)) === p ? '-1' : String(FOOD_ZONES.indexOf(z)))} />
          <p className="mt-3 text-[.97rem] text-soft">Dearest state: {f.h[m][0]}, {naira(f.h[m][1])}. Cheapest: {f.l[m][0]}, {naira(f.l[m][1])}.</p>
        </section>
      </div>
    </div>
  )
}
