import { useMemo, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { MONTHS, ORDERS, SERVICES, ZONES, summarise, type Order } from '../lib/deliveries'
import { count, naira, nairaShort, pct } from '../lib/format'
import { Bars, Trend } from './charts'
import { Segmented, btn } from './ui'

type Metric = 'orders' | 'onTimeRate' | 'revenue'
const METRICS = [['onTimeRate', 'On-time rate'], ['orders', 'Orders'], ['revenue', 'Revenue']] as const
const QUARTERS = ['Q1', 'Q2']

function Filter({ id, label, all, options, value, onChange }: { id: string; label: string; all: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="min-w-0 flex-1 basis-40">
      <label htmlFor={id} className="mb-1.5 block text-[.94rem] text-soft">{label}</label>
      <div className="relative">
        <select id={id} value={value} onChange={e => onChange(e.target.value)} className="h-12 w-full appearance-none rounded-xl border border-line bg-raise pl-4 pr-10 text-base transition-colors hover:border-ink">
          <option value="">{all}</option>
          {options.map(o => <option key={o}>{o}</option>)}
        </select>
        <ChevronDown size={18} aria-hidden className="pointer-events-none absolute right-3.5 top-3.5 text-soft" />
      </div>
    </div>
  )
}

export default function SwiftExplorer() {
  const [zone, setZone] = useState('')
  const [service, setService] = useState('')
  const [quarter, setQuarter] = useState('')
  const [metric, setMetric] = useState<Metric>('onTimeRate')

  const rows = useMemo(() => ORDERS.filter(o =>
    (!zone || o.zone === zone) && (!service || o.service === service) && (!quarter || (o.month <= 3) === (quarter === 'Q1'))), [zone, service, quarter])
  const all = summarise(rows)
  const group = (keys: string[], test: (o: Order, k: string) => boolean) =>
    keys.map(name => ({ name, ...summarise(rows.filter(o => test(o, name))) })).filter(g => g.orders)
  const byZone = group(ZONES, (o, k) => o.zone === k)
  const byMonth = group(MONTHS, (o, k) => MONTHS[o.month - 1] === k)
  const byService = group(SERVICES, (o, k) => o.service === k)
  const filtered = zone || service || quarter
  const reset = () => { setZone(''); setService(''); setQuarter('') }
  const format = metric === 'orders' ? count : metric === 'revenue' ? nairaShort : pct
  const card = 'rounded-2xl border border-line bg-raise p-5 sm:p-6'

  return (
    <div className="rounded-3xl bg-panel p-4 sm:p-7">
      <div className="flex flex-wrap items-end gap-3">
        <Filter id="f-zone" label="Zone" all="All zones" options={ZONES} value={zone} onChange={setZone} />
        <Filter id="f-service" label="Service" all="All services" options={SERVICES} value={service} onChange={setService} />
        <Filter id="f-quarter" label="Quarter" all="Both quarters" options={QUARTERS} value={quarter} onChange={setQuarter} />
        <button type="button" onClick={reset} disabled={!filtered} className={`${btn.line} disabled:cursor-default disabled:opacity-40 disabled:hover:border-line`}>Reset</button>
      </div>

      <dl aria-live="polite" className="my-6 grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
        {[['Orders', count(all.orders)], ['Revenue', naira(all.revenue)], ['On-time rate', pct(all.onTimeRate)], ['Failed rate', pct(all.failedRate)]].map(([k, v]) => (
          <div key={k}><dt className="text-[.95rem] text-soft">{k}</dt><dd className="text-[1.65rem] font-semibold leading-tight tracking-tight sm:text-3xl">{v}</dd></div>
        ))}
      </dl>
      {all.orders < 30 && <p className="mb-5 text-[.97rem] text-alert">{all.orders ? `Only ${all.orders} orders match, so these rates can change a lot with one delivery.` : 'No orders match these filters.'}</p>}

      <div className="grid gap-4 lg:grid-cols-2">
        <section className={`${card} lg:col-span-2`}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl">By month</h3>
            <Segmented label="Monthly measure" options={METRICS} value={metric} onChange={setMetric} />
          </div>
          <Trend data={byMonth.map(m => ({ name: m.name, value: m[metric] }))} format={format} label={METRICS.find(m => m[0] === metric)![1]} max={metric === 'onTimeRate' ? 100 : undefined} />
        </section>
        <section className={card}>
          <h3 className="mb-4 text-xl">On-time rate by zone</h3>
          <Bars data={byZone.map(z => ({ name: z.name, value: z.onTimeRate }))} format={pct} label="On-time rate" max={100} selected={zone} onSelect={z => setZone(z === zone ? '' : z)} />
        </section>
        <section className={card}>
          <h3 className="mb-4 text-xl">Failed rate by zone</h3>
          <Bars data={byZone.map(z => ({ name: z.name, value: z.failedRate }))} format={pct} label="Failed rate" tone="alert" max={Math.max(5, ...byZone.map(z => z.failedRate))} />
        </section>
        <section className={`${card} lg:col-span-2`}>
          <h3 className="mb-4 text-xl">Revenue by service</h3>
          <Bars data={byService.map(s => ({ name: s.name, value: s.revenue }))} format={nairaShort} label="Revenue" selected={service} onSelect={s => setService(s === service ? '' : s)} />
        </section>
      </div>
    </div>
  )
}
