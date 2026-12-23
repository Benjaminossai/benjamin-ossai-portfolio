import { useState, type ReactNode } from 'react'
import { ArrowDown } from 'lucide-react'

interface Formula { name: string; job: string; code: string; plain: string; inLabel: string; input: string[]; outLabel: string; output: string[] }
/** Formulas copied from the CityMart workbook, with sample rows from the same sheet. */
const FORMULAS: Formula[] = [
  { name: 'Clean', job: 'Standardize payment labels', code: '=ARRAYFORMULA(IF((Sales!H2:H991="Card")+(Sales!H2:H991="POS"),"POS Card",IF(Sales!H2:H991="Transfer","Bank Transfer",Sales!H2:H991)))', plain: 'The same payment method appears under different names. One formula reads all 990 rows and gives each method a single name.', inLabel: 'As recorded', input: ['Card', 'POS', 'POS Card', 'Transfer', 'Cash'], outLabel: 'After cleaning', output: ['POS Card', 'POS Card', 'POS Card', 'Bank Transfer', 'Cash'] },
  { name: 'Join', job: 'Bring in product details', code: '=XLOOKUP(E2,Products!A:A,Products!B:B)', plain: 'The sales table only stores a product ID. This finds that ID in the Products table and returns the name. The same pattern fetches category, cost, price and store.', inLabel: 'Product ID', input: ['P019', 'P034', 'P013'], outLabel: 'Product name', output: ['Fresh Product 5', 'Personal Product 6', 'Snacks Product 6'] },
  { name: 'Calculate', job: 'Revenue after discount', code: '=F2*T2*(1-G2/100)', plain: 'Quantity times unit price, less the discount. Every total on the dashboard is built from this line.', inLabel: 'Quantity, price, discount', input: ['4 × ₦1,150, 0%', '4 × ₦1,150, 5%', '4 × ₦1,150, 10%'], outLabel: 'Revenue', output: ['₦4,600', '₦4,370', '₦4,140'] },
  { name: 'Summarize', job: 'Rank stores by revenue', code: `=IFERROR(QUERY(A2:M991,"SELECT B, SUM(J) WHERE M = 1 GROUP BY B ORDER BY SUM(J) DESC LABEL B '', SUM(J) ''",0),{"No Data",0})`, plain: 'Groups the sales by store, adds up revenue and sorts from highest to lowest. Column M marks the rows that match the dashboard filters, so the chart always follows them.', inLabel: 'From', input: ['990 sales lines'], outLabel: 'Ranked result', output: ['Ikeja ₦1,635,060', 'Lekki ₦1,289,515', 'Yaba ₦879,610', 'Surulere ₦675,673', 'Ajah ₦632,933'] },
  { name: 'Find', job: 'Name the best month', code: '=INDEX(P19:P23,MATCH(MAX(Q19:Q23),Q19:Q23,0))', plain: 'Finds the highest monthly revenue, then returns the month beside it. The written insight on the dashboard updates by itself.', inLabel: 'Monthly revenue', input: ['Jul ₦784,193', 'Aug ₦1,009,385', 'Sep ₦720,950', 'Oct ₦883,468', 'Nov ₦1,017,443'], outLabel: 'Best month', output: ['Nov'] },
]

/** Light syntax colouring: functions, text and sheet references. */
function paint(code: string): ReactNode[] {
  return code.split(/("(?:[^"]*)"|[A-Z]{2,}(?=\()|(?:\w+!)?[A-Z]{1,2}\d*(?::[A-Z]{1,2}\d*)?(?![\w(]))/g).map((t, i) =>
    /^"/.test(t) ? <span key={i} className="text-[#ffb59d]">{t}</span> : /^[A-Z]{2,}$/.test(t) && code.includes(t + '(') ? <span key={i} className="font-semibold text-white">{t}</span> : i % 2 ? <span key={i} className="text-[#a9b7ff]">{t}</span> : <span key={i} className="text-white/60">{t}</span>)
}

export default function FormulaLab() {
  const [i, setI] = useState(0)
  const f = FORMULAS[i]
  return (
    <div className="overflow-hidden rounded-[26px] bg-night text-white ring-1 ring-white/10">
      <div role="group" aria-label="Formula steps" className="flex overflow-x-auto border-b border-white/15">
        {FORMULAS.map((x, n) => (
          <button key={x.name} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`relative shrink-0 flex-1 px-5 py-4 text-left transition-colors -outline-offset-4 sm:px-7 sm:py-5 ${n === i ? 'text-white' : 'text-white/70 hover:text-white'}`}>
            <span className="block text-[1.08rem] font-semibold">{x.name}</span><span className="hidden whitespace-nowrap text-[.9rem] lg:block">{x.job}</span>
            <span className={`absolute inset-x-0 bottom-0 h-[3px] bg-coral transition-transform duration-300 ${n === i ? '' : 'scale-x-0'}`} />
          </button>
        ))}
      </div>
      <div key={i} className="swap grid grid-cols-[minmax(0,1fr)] gap-10 p-6 sm:p-9 lg:min-h-[25rem] lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:p-12">
        <div className="min-w-0">
          <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] font-code text-[1rem] leading-[1.75] sm:text-[1.22rem]"><code>{paint(f.code)}</code></pre>
          <p className="mt-8 max-w-[52ch] text-[1.08rem] leading-relaxed text-white/80">{f.plain}</p>
        </div>
        <div className="min-w-0 self-center">
          <p className="mb-2 text-[.95rem] text-white/65">{f.inLabel}</p>
          <ul className="flex flex-wrap gap-2">{f.input.map((t, n) => <li key={n} className="rounded-lg border border-white/25 px-3 py-1.5 font-code text-[.92rem]">{t}</li>)}</ul>
          <ArrowDown size={22} aria-hidden className="my-5 text-coral" />
          <p className="mb-2 text-[.95rem] text-white/65">{f.outLabel}</p>
          <ul className="flex flex-wrap gap-2">{f.output.map((t, n) => <li key={n} className="swap rounded-lg bg-white px-3 py-1.5 font-code text-[.92rem] font-medium text-night" style={{ animationDelay: `${120 + n * 70}ms`, animationFillMode: 'backwards' }}>{t}</li>)}</ul>
        </div>
      </div>
    </div>
  )
}
