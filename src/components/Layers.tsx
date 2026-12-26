import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { CITYMART, CITYMART_PROFIT } from '../data/projects'
import { nairaShort, pct } from '../lib/format'
import Rise from './Rise'

const RAW = ['Card', 'POS', 'Transfer', 'Card', 'Transfer', 'Cash']
const CLEAN = ['POS Card', 'POS Card', 'Bank Transfer', 'POS Card', 'Bank Transfer', 'Cash']
const COLOR: Record<string, string> = { 'POS Card': 'var(--data)', 'Bank Transfer': 'var(--alert)', Cash: 'var(--ink)' }
const topStore = Math.max(...CITYMART.store.map(s => s[1]))

const Lines = ({ labels, clean }: { labels: string[]; clean?: boolean }) => <>{labels.map((l, i) => (
  <span key={i} className="line"><i /><i /><b style={clean ? { background: COLOR[l], color: 'var(--raise)' } : undefined}>{l}</b></span>
))}</>

const STEPS = [
  { name: 'Start with the raw sales', text: 'The sheet has 990 sales lines, but only IDs, quantities and discounts. The same payment method is even written in two ways.',
    sheet: <Lines labels={RAW} /> },
  { name: 'Clean it', text: '“Card” and “POS” mean the same thing, so both become “POS Card”. “Transfer” becomes “Bank Transfer”. Now each method is counted once.',
    sheet: <Lines labels={CLEAN} clean /> },
  { name: 'Work out the profit', text: 'Every sale is joined to its product’s cost and price. That turns quantities into revenue and profit for each category.',
    sheet: <>{CITYMART.category.map(([n]) => <span key={n} className="line"><em>{n}</em><strong>{nairaShort(CITYMART_PROFIT[n])}</strong></span>)}</> },
  { name: 'Show the answer', text: 'The totals become one page the owner can read in a minute: weekends bring in 44% of sales, and Fresh Produce keeps only 8.6% as profit.',
    sheet: <><span className="tiles"><b>{nairaShort(CITYMART.total)}<small>Revenue</small></b><b>{pct((100 * CITYMART.profit) / CITYMART.total)}<small>Margin</small></b></span><span className="chart">{CITYMART.store.map(s => <i key={s[0]} style={{ height: `${(100 * s[1]) / topStore}%` }} />)}</span></> },
]

/** How an analysis is made, as sheets that stack up in space while the visitor reads. */
export default function Layers() {
  const steps = useRef<HTMLOListElement>(null), [at, setAt] = useState(0)
  useEffect(() => {
    const look = () => setAt(Math.max(0, [...steps.current!.children].filter(c => c.getBoundingClientRect().top < innerHeight * (innerWidth < 1024 ? 0.86 : 0.62)).length - 1))
    look(); addEventListener('scroll', look, { passive: true })
    return () => removeEventListener('scroll', look)
  }, [])
  return (
    <section id="how" className="bg-panel pt-[clamp(5rem,10vw,9.5rem)]">
      <div className="wrap">
        <h2 className="reveal rise h-section max-w-[16ch]"><Rise>How raw data becomes a decision</Rise></h2>
        <p className="reveal lead mt-6">This is what I did in the CityMart project, one layer at a time. Scroll to build it.</p>
        <div className="grid gap-x-16 lg:grid-cols-[1.1fr_1fr]">
          <div className="stage">
            <div aria-hidden className="pile">
              {STEPS.map((s, i) => <div key={s.name} className="sheet" data-state={i < at ? 'done' : i === at ? 'now' : 'next'} style={{ '--n': i } as CSSProperties}>{s.sheet}</div>)}
            </div>
          </div>
          <ol ref={steps} className="relative pb-[clamp(4rem,9vw,8rem)]">
            {STEPS.map((s, i) => (
              <li key={s.name} className={`flex min-h-[44svh] flex-col justify-center transition-opacity duration-500 lg:min-h-[78svh] ${i === at ? '' : 'opacity-90'}`}>
                <p className="text-[1.05rem] font-semibold text-data">Step {i + 1} of {STEPS.length}</p>
                <h3 className="mt-2 text-[clamp(1.7rem,3vw,2.5rem)]">{s.name}</h3>
                <p className="mt-3 max-w-[44ch] text-[1.12rem] leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
