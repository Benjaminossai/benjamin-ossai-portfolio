import { FOODS, FLAT, change, signed } from '../lib/foods'
import { naira } from '../lib/format'

const LAST = 5 // May 2026
const ROWS = [FOODS.filter((_, i) => i % 2 === 0), FOODS.filter((_, i) => i % 2 === 1)]

/** Two bands of real food prices that slide past each other as the page scrolls. */
export default function PriceRibbon() {
  return (
    <section aria-label="Food prices in May 2026" className="bg-night pb-[clamp(4rem,8vw,7rem)] pt-6 text-white">
      <div className="ribbon space-y-3 overflow-x-clip">
        {ROWS.map((row, n) => (
          <ul key={n} className={`flex w-max gap-3 ${n ? 'slide-back' : 'slide'}`}>
            {row.map(f => {
              const c = change(f, LAST, 'start')!
              return (
                <li key={f.n} className="flex items-baseline gap-3 whitespace-nowrap rounded-full border border-white/20 bg-night px-6 py-3.5 text-[1.05rem]">
                  <span className="font-medium">{f.n}</span><span className="text-white/75">{naira(f.p[LAST])}</span>
                  <span className={`font-semibold ${c > FLAT ? 'text-coral' : 'text-[#a5b3ff]'}`}>{signed(c)}</span>
                </li>
              )
            })}
          </ul>
        ))}
      </div>
      <p className="wrap mt-6 text-[.98rem] text-white/75">Average prices in Nigeria, May 2026, and the change since December 2025. Source: National Bureau of Statistics.</p>
    </section>
  )
}
