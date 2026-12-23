import { CITYMART, CITYMART_PROFIT } from '../data/projects'
import { MONTHS, ORDERS, SERVICES, ZONES, summarise } from '../lib/deliveries'
import { naira, pct } from '../lib/format'

interface Data { title: string; note: string; head: string[]; rows: string[][]; total: string[]; narrow?: boolean }

function Table({ title, note, head, rows, total, narrow }: Data) {
  const cell = (i: number) => `whitespace-nowrap py-2.5 ${i ? 'pl-6 text-right' : 'text-left font-medium'}`
  return (
    <div className="mt-10 first:mt-0">
      <h3 className="text-xl">{title}</h3>
      <p className="mb-3 mt-1.5 max-w-[66ch] text-[1.04rem] text-soft">{note}{!narrow && <span className="sm:hidden"> Swipe the table sideways to see every column.</span>}</p>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={title}>
        <table className="w-full border-collapse text-[.98rem]">
          <thead><tr className="border-b border-ink">{head.map((h, i) => <th key={h} scope="col" className={`${cell(i)} font-semibold`}>{h}</th>)}</tr></thead>
          <tbody>{rows.map(r => <tr key={r[0]} className="border-b border-line">{r.map((c, i) => i ? <td key={i} className={cell(i)}>{c}</td> : <th key={i} scope="row" className={cell(i)}>{c}</th>)}</tr>)}</tbody>
          <tfoot><tr className="font-semibold">{total.map((c, i) => <td key={i} className={cell(i)}>{c}</td>)}</tr></tfoot>
        </table>
      </div>
    </div>
  )
}

const share = (n: number) => pct((100 * n) / CITYMART.total)
const profit = Object.values(CITYMART_PROFIT).reduce((a, b) => a + b, 0)

function cityMart(): Data[] {
  return [
    { title: 'By product category', note: 'Compare the two share columns. A category with a larger share of profit than of revenue is doing better than average.', head: ['Category', 'Revenue', 'Share of revenue', 'Gross profit', 'Share of profit', 'Margin'],
      rows: CITYMART.category.map(([n, r]) => [n, naira(r), share(r), naira(CITYMART_PROFIT[n]), pct((100 * CITYMART_PROFIT[n]) / profit), pct((100 * CITYMART_PROFIT[n]) / r)]), total: ['Total', naira(CITYMART.total), '100%', naira(1287790), '100%', pct((100 * profit) / CITYMART.total)] },
    { title: 'By store', note: 'The last column compares each branch with Ikeja, the largest.', head: ['Store', 'Revenue', 'Share of revenue', 'Against Ikeja'],
      rows: CITYMART.store.map(([n, r]) => [n, naira(r), share(r), pct((100 * r) / CITYMART.store[0][1])]), total: ['Total', naira(CITYMART.total), '100%', ''] },
    { title: 'By day of the week', narrow: true, note: 'Revenue for the whole period, added up by weekday.', head: ['Day', 'Revenue', 'Share of revenue'],
      rows: CITYMART.weekday.map(([n, r]) => [n, naira(r), share(r)]), total: ['Total', naira(CITYMART.total), '100%'] },
  ]
}

function swift(): Data[] {
  const head = ['Orders', 'Late', 'Failed', 'On-time rate', 'Failed rate', 'Revenue']
  const line = (name: string, rows: typeof ORDERS) => { const s = summarise(rows); return [name, `${s.orders}`, `${s.late}`, `${s.failed}`, pct(s.onTimeRate), pct(s.failedRate), naira(s.revenue)] }
  const total = line('All orders', ORDERS)
  return [
    { title: 'By zone', note: 'Late orders were delivered after the promised time. Failed orders were never delivered.', head: ['Zone', ...head], rows: ZONES.map(z => line(z, ORDERS.filter(o => o.zone === z))), total },
    { title: 'By service', note: 'Standard promises 24 hours, Same-Day 6 hours and Express 2 hours.', head: ['Service', ...head], rows: SERVICES.map(v => line(v, ORDERS.filter(o => o.service === v))), total },
    { title: 'By month', note: 'Volume rose through the half-year. The on-time rate dipped in April and recovered.', head: ['Month', ...head], rows: MONTHS.map((m, i) => line(m, ORDERS.filter(o => o.month === i + 1))), total },
  ]
}

/** Full breakdown tables for a case study. */
export default function Results({ slug }: { slug: string }) {
  return <>{(slug === 'swift-dispatch' ? swift() : cityMart()).map(t => <Table key={t.title} {...t} />)}</>
}
