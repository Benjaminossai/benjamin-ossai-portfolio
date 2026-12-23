import { CITYMART } from '../data/projects'
import { MONTHS, ORDERS, SERVICES, ZONES, summarise } from './deliveries'
import { nairaShort, pct } from './format'

export interface Question { q: string; answer: string; note: string; from: 'Swift Dispatch' | 'CityMart'; to: string; bars: { name: string; value: number; show: string; hot?: boolean }[] }
const zone = ZONES.map(z => ({ name: z, ...summarise(ORDERS.filter(o => o.zone === z)) }))
const month = MONTHS.map((m, i) => ({ name: m, ...summarise(ORDERS.filter(o => o.month === i + 1)) }))
const service = SERVICES.map(s => ({ name: s, ...summarise(ORDERS.filter(o => o.service === s)) }))
const swift = { from: 'Swift Dispatch', to: '/projects/swift-dispatch' } as const
const mart = { from: 'CityMart', to: '/projects/citymart' } as const
const money = (rows: [string, number, number?][], hot: string[]) => rows.map(([name, value]) => ({ name, value, show: nairaShort(value), hot: hot.includes(name) }))

export const QUESTIONS: Question[] = [
  { ...swift, q: 'Which zone fails the most?', answer: 'Ikorodu. 12.8% of its orders are never delivered, almost four times the company rate.', note: 'Failed orders divided by all orders in the zone.', bars: [...zone].sort((a, b) => b.failedRate - a.failedRate).map(z => ({ name: z.name, value: z.failedRate, show: pct(z.failedRate), hot: z.name === 'Ikorodu' })) },
  { ...mart, q: 'Which category makes the best margin?', answer: 'Personal Care keeps 39.1% of its revenue as profit. Fresh Produce sells about as much and keeps 8.6%.', note: 'Total profit divided by total revenue for each category.', bars: [...CITYMART.category].sort((a, b) => b[2]! - a[2]!).map(([name, , m]) => ({ name, value: m!, show: pct(m!), hot: name === 'Personal Care' })) },
  { ...swift, q: 'Is delivery getting better?', answer: 'Not clearly. On-time delivery fell to 51.2% in April and recovered to 63.2% in June, still below January.', note: 'On-time orders divided by delivered orders each month.', bars: month.map(m => ({ name: m.name, value: m.onTimeRate, show: pct(m.onTimeRate), hot: m.name === 'Apr' })) },
  { ...mart, q: 'Are weekends worth more staff?', answer: 'Yes. Saturday and Sunday bring in 44% of revenue from two days of the week.', note: 'Total revenue by day of the week over the whole period.', bars: money(CITYMART.weekday, ['Sat', 'Sun']) },
  { ...swift, q: 'Which service earns most per delivery?', answer: 'Same-Day, at about ₦6,900 per delivered order. Standard earns the most in total but only about ₦2,800 each.', note: 'Revenue divided by delivered orders.', bars: service.map(s => ({ name: s.name, value: s.revenue / (s.orders - s.failed), show: '₦' + Math.round(s.revenue / (s.orders - s.failed)).toLocaleString('en-NG'), hot: s.name === 'Same-Day' })).sort((a, b) => b.value - a.value) },
  { ...mart, q: 'Which store sells the most?', answer: 'Ikeja, with ₦1.64M. That is about 2.6 times the revenue of Ajah.', note: 'Revenue after discounts, 1 July to 14 December.', bars: money(CITYMART.store, ['Ikeja']) },
  { ...swift, q: 'How reliable is each zone?', answer: 'Ikeja, Surulere and Yaba are close to 76%. Lekki, Victoria Island and Ikorodu fall well behind.', note: 'On-time orders divided by delivered orders.', bars: [...zone].sort((a, b) => b.onTimeRate - a.onTimeRate).map(z => ({ name: z.name, value: z.onTimeRate, show: pct(z.onTimeRate), hot: z.onTimeRate > 70 })) },
  { ...mart, q: 'What was the best month?', answer: 'November, at ₦1.02M. It beat September, the weakest full month, by 41%.', note: 'Full months only. December stops on the 14th.', bars: money(CITYMART.month, ['Nov']) },
]
