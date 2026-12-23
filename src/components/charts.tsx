import { Bar, BarChart, CartesianGrid, Cell, LabelList, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export interface Point { name: string; value: number }
interface Props { data: Point[]; format: (n: number) => string; label: string; tone?: 'data' | 'alert'; selected?: string; onSelect?: (name: string) => void; max?: number }

const tick = { fill: 'var(--soft)', fontSize: 14 }
const tip = (format: Props['format'], label: string) => (
  <Tooltip cursor={{ fill: 'var(--line)', opacity: 0.45 }} isAnimationActive={false}
    formatter={(v: unknown) => [format(Number(v)), label]}
    contentStyle={{ background: 'var(--raise)', border: '1px solid var(--line)', borderRadius: 10, color: 'var(--ink)', fontSize: 14 }}
    labelStyle={{ fontWeight: 600 }} itemStyle={{ color: 'var(--ink)' }} />
)
const summary = (p: Props) => `${p.label}: ${p.data.map(d => `${d.name} ${p.format(d.value)}`).join(', ')}`

/** Horizontal bars, for comparing named groups. */
export function Bars(p: Props) {
  const widest = Math.max(...p.data.map(d => d.name.length))
  return (
    <div role="img" aria-label={summary(p)} style={{ height: p.data.length * 44 + 8 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={p.data} layout="vertical" margin={{ top: 0, right: 74, bottom: 0, left: 0 }} barCategoryGap={9} accessibilityLayer={false}>
          <XAxis type="number" hide domain={[0, p.max ?? 'dataMax']} />
          <YAxis type="category" dataKey="name" width={widest * 8.2 + 14} axisLine={false} tickLine={false} tick={{ ...tick, fill: 'var(--ink)' }} interval={0} />
          {tip(p.format, p.label)}
          <Bar dataKey="value" radius={[0, 4, 4, 0]} isAnimationActive={false} onClick={d => p.onSelect?.(String(d.name))} cursor={p.onSelect ? 'pointer' : undefined}>
            {p.data.map(d => <Cell key={d.name} fill={!p.selected || p.selected === d.name ? `var(--${p.tone ?? 'data'})` : 'var(--data-mid)'} />)}
            <LabelList dataKey="value" position="right" formatter={(v: unknown) => p.format(Number(v))} style={{ fill: 'var(--ink)', fontSize: 14, fontWeight: 600 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

/** Vertical bars, for ordered groups such as months and weekdays. */
export function Columns(p: Props) {
  return (
    <div role="img" aria-label={summary(p)} className="h-[290px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={p.data} margin={{ top: 26, right: 0, bottom: 0, left: 0 }} barCategoryGap="16%" accessibilityLayer={false}>
          <XAxis dataKey="name" axisLine={{ stroke: 'var(--line)' }} tickLine={false} tick={tick} interval={0} />
          <YAxis hide domain={[0, 'dataMax']} />
          {tip(p.format, p.label)}
          <Bar dataKey="value" radius={[4, 4, 0, 0]} isAnimationActive={false} onClick={d => p.onSelect?.(String(d.name))} cursor={p.onSelect ? 'pointer' : undefined}>
            {p.data.map(d => <Cell key={d.name} fill={!p.selected || p.selected === d.name ? 'var(--data)' : 'var(--data-mid)'} />)}
            <LabelList dataKey="value" position="top" formatter={(v: unknown) => p.format(Number(v)).replace('₦', '')} style={{ fill: 'var(--ink)', fontSize: 13, fontWeight: 600 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function Trend(p: Props) {
  return (
    <div role="img" aria-label={summary(p)} className="h-[290px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={p.data} margin={{ top: 26, right: 26, bottom: 0, left: 26 }} accessibilityLayer={false}>
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={tick} interval={0} />
          <YAxis hide domain={[0, p.max ?? 'dataMax']} />
          {tip(p.format, p.label)}
          <Line dataKey="value" stroke="var(--data)" strokeWidth={2.5} dot={{ r: 4, fill: 'var(--data)', strokeWidth: 0 }} isAnimationActive={false}>
            <LabelList dataKey="value" position="top" offset={11} formatter={(v: unknown) => p.format(Number(v))} style={{ fill: 'var(--ink)', fontSize: 13, fontWeight: 600 }} />
          </Line>
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
