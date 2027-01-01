import sql from '../data/sql.json'
import mart from '../data/mart-sql.json'
import { CITYMART, CITYMART_PROFIT } from '../data/projects'
import { FOODS, FOOD_CATEGORIES, FOOD_ZONES, STAPLES, basket, change, food, mean, price, signed } from '../lib/foods'
import { MONTHS, ORDERS, SERVICES, ZONES, summarise } from '../lib/deliveries'
import { naira, pct } from '../lib/format'

interface Data { title: string; note: string; head: string[]; rows: string[][]; total: string[]; narrow?: boolean }

function Table({ title, note, head, rows, total, narrow }: Data) {
  const cell = (i: number) => `whitespace-nowrap py-2.5 ${i ? 'pl-3 text-right sm:pl-6' : 'text-left font-medium'}`
  return (
    <div className="mt-10 first:mt-0">
      <h3 className="text-xl">{title}</h3>
      <p className="mb-3 mt-1.5 max-w-[66ch] text-[1.04rem] text-soft">{note}</p>
      {!narrow && (
        <ul className="border-t border-ink md:hidden">
          {[...rows, total].map((r, n) => (
            <li key={r[0]} className={`border-b border-line py-4 ${n === rows.length ? 'font-semibold' : ''}`}>
              <p className="text-[1.08rem] font-semibold">{r[0]}</p>
              <dl className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(6.4rem,1fr))] gap-x-3 gap-y-2.5">
                {r.map((c, i) => i > 0 && c ? <div key={i}><dt className="text-[.86rem] font-normal text-soft">{head[i]}</dt><dd className="leading-snug">{c}</dd></div> : null)}
              </dl>
            </li>
          ))}
        </ul>
      )}
      <div className={`overflow-x-auto ${narrow ? '' : 'hidden md:block'}`} tabIndex={0} role="region" aria-label={title}>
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
const profit = CITYMART.profit

function cityMart(): Data[] {
  return [
    { title: 'By product category', note: 'Compare the two share columns. A category with a larger share of profit than of revenue is doing better than average.', head: ['Category', 'Revenue', 'Share of revenue', 'Gross profit', 'Share of profit', 'Margin'],
      rows: CITYMART.category.map(([n, r]) => [n, naira(r), share(r), naira(CITYMART_PROFIT[n]), pct((100 * CITYMART_PROFIT[n]) / profit), pct((100 * CITYMART_PROFIT[n]) / r)]), total: ['Total', naira(CITYMART.total), '100%', naira(profit), '100%', pct((100 * profit) / CITYMART.total)] },
    { title: 'By store', note: 'The last column compares each branch with Ikeja, the largest.', head: ['Store', 'Revenue', 'Share of revenue', 'Against Ikeja'],
      rows: CITYMART.store.map(([n, r]) => [n, naira(r), share(r), pct((100 * r) / CITYMART.store[0][1])]), total: ['Total', naira(CITYMART.total), '100%', ''] },
    { title: 'By day of the week', narrow: true, note: 'Revenue for the whole period, added up by weekday.', head: ['Day', 'Revenue', 'Share of revenue'],
      rows: CITYMART.weekday.map(([n, r]) => [n, naira(r), share(r)]), total: ['Total', naira(CITYMART.total), '100%'] },
    { title: 'By payment method', note: 'After merging the six labels in the raw data into three methods.', head: ['Method', 'Revenue', 'Share of revenue'],
      rows: CITYMART.payment.map(([n, r]) => [n, naira(r), share(r)]), total: ['Total', naira(CITYMART.total), '100%'] },
  ]
}

function swift(): Data[] {
  const head = ['Orders', 'Late', 'Failed', 'On-time rate', 'Failed rate', 'Revenue']
  const line = (name: string, rows: typeof ORDERS) => { const s = summarise(rows); return [name, `${s.orders}`, `${s.late}`, `${s.failed}`, pct(s.onTimeRate), pct(s.failedRate), naira(s.revenue)] }
  const total = line('All orders', ORDERS)
  return [
    { title: 'By zone', note: 'Late orders were delivered after the promised time. Failed orders were never delivered.', head: ['Zone', ...head], rows: ZONES.map(z => line(z, ORDERS.filter(o => o.zone === z))), total },
    { title: 'By service', note: 'Standard promises 24 hours, Same-Day 6 hours and Express 2 hours.', head: ['Service', ...head], rows: SERVICES.map(v => line(v, ORDERS.filter(o => o.service === v))), total },
    { title: 'By month', note: 'Orders dipped to 74 in March, then rose every month to 96 in June. The on-time rate was lowest in April.', head: ['Month', ...head], rows: MONTHS.map((m, i) => line(m, ORDERS.filter(o => o.month === i + 1))), total },
  ]
}

function foodPrices(): Data[] {
  const head = ['Foods', 'From last month', 'From last year', 'Since December', 'Cheaper than last year']
  const line = (name: string, rows: typeof FOODS) => [name, `${rows.length}`, ...(['month', 'year', 'start'] as const).map(a => signed(mean(rows.map(f => change(f, 5, a)!)))), `${rows.filter(f => change(f, 5, 'year')! < 0).length}`]
  const dearest = (z: number) => FOODS.filter(f => f.z[z][5] === Math.max(...f.z.map(x => x[5]))).length
  const cheapest = (z: number) => FOODS.filter(f => f.z[z][5] === Math.min(...f.z.map(x => x[5]))).length
  const gap = (n: number, base: number) => signed(100 * (n / base - 1))
  return [
    { title: 'By food category, May 2026', note: 'Simple averages of the foods in each group. Every food counts equally.', head: ['Category', ...head], rows: FOOD_CATEGORIES.map(c => line(c, FOODS.filter(f => f.c === c))), total: line('All foods', FOODS) },
    { title: 'By zone, May 2026', note: 'The basket is one kilogram each of local rice, brown beans, white garri, yam, tomatoes and onions. The last two columns count the foods for which the zone is the dearest or the cheapest of the six.', head: ['Zone', 'Basket, December', 'Basket, May', 'Change', 'Dearest for', 'Cheapest for'],
      rows: FOOD_ZONES.map((n, z) => [n, naira(basket(STAPLES, 0, z)), naira(basket(STAPLES, 5, z)), gap(basket(STAPLES, 5, z), basket(STAPLES, 0, z)), `${dearest(z)}`, `${cheapest(z)}`]), total: ['Nigeria', naira(basket(STAPLES, 0)), naira(basket(STAPLES, 5)), gap(basket(STAPLES, 5), basket(STAPLES, 0)), '', ''] },
    { title: 'Six staples, national price per kilogram', note: 'The same six foods, with all three comparisons for May 2026.', head: ['Food', 'December', 'May', 'From last month', 'From last year', 'Since December'],
      rows: STAPLES.map(n => { const f = food(n); return [n, naira(price(f, 0)), naira(price(f, 5)), signed(change(f, 5, 'month')!), signed(change(f, 5, 'year')!), signed(change(f, 5, 'start')!)] }),
      total: ['Six together', naira(basket(STAPLES, 0)), naira(basket(STAPLES, 5)), gap(basket(STAPLES, 5), STAPLES.reduce((t, n) => t + food(n).b[5], 0)), gap(basket(STAPLES, 5), STAPLES.reduce((t, n) => t + food(n).y[5]!, 0)), gap(basket(STAPLES, 5), basket(STAPLES, 0))] },
  ]
}

function delivery(): Data[] {
  const rows = (sql[1] as unknown as { table: { rows: (string | number)[][] } }).table.rows
  const done = rows.filter(r => r[6] === 'Delivered')
  const by = (col: number, title: string, head: string): Data => ({
    title, note: 'Delivered orders only.', head: [head, 'Orders', 'Money made'], narrow: true,
    rows: [...new Set(done.map(r => r[col] as string))].map(k => { const g = done.filter(r => r[col] === k); return [k, `${g.length}`, naira(g.reduce((t, r) => t + (r[5] as number), 0))] }),
    total: ['Total', `${done.length}`, naira(done.reduce((t, r) => t + (r[5] as number), 0))],
  })
  return [by(3, 'By rider', 'Rider'), by(2, 'By city', 'City'), by(4, 'By item', 'Item'), by(7, 'By month', 'Month')]
}

function martSql(): Data[] {
  const total = mart.items[0].rows[0][0] as number
  return [
    { title: 'By category', note: 'Lowest margin first.', head: ['Category', 'Revenue', 'Profit', 'Margin'], rows: mart.categories.map(c => [c.name, naira(c.revenue), naira(c.profit), pct(c.margin)]), total: ['Total', naira(total), naira(mart.items[0].rows[0][1] as number), pct(mart.items[0].rows[0][2] as number)] },
    { title: 'By store', note: 'Revenue from joining all three tables.', narrow: true, head: ['Store', 'Revenue', 'Share'], rows: mart.items[1].rows.map(r => [String(r[0]), naira(r[1] as number), pct((100 * (r[1] as number)) / total)]), total: ['Total', naira(total), '100%'] },
  ]
}

const TABLES: Record<string, () => Data[]> = { 'citymart': cityMart, 'swift-dispatch': swift, 'food-prices': foodPrices, 'sql-practice': delivery, 'citymart-sql': martSql }

/** Full breakdown tables for a case study. */
export default function Results({ slug }: { slug: string }) {
  return <>{TABLES[slug]().map(t => <Table key={t.title} {...t} />)}</>
}
