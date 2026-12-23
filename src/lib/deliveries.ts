import raw from '../data/deliveries.json'

/** One row per order in the "Deliveries" tab of the Swift Dispatch workbook. */
export interface Order { month: number; zone: string; service: string; failed: boolean; revenue: number; onTime: boolean }
export const ZONES = raw.zones
export const SERVICES = raw.services
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']

export const ORDERS: Order[] = raw.rows.map(([m, z, s, , failed, revenue, onTime]) => ({
  month: m, zone: ZONES[z], service: SERVICES[s], failed: failed === 1, revenue, onTime: onTime === 1,
}))

/** On-time rate excludes failed orders. Failed rate uses every order. Same definitions as the workbook. */
export function summarise(rows: Order[]) {
  const failed = rows.filter(r => r.failed).length
  const onTime = rows.filter(r => r.onTime).length
  const delivered = rows.length - failed
  return {
    orders: rows.length, failed, onTime, late: delivered - onTime,
    revenue: rows.reduce((t, r) => t + r.revenue, 0),
    onTimeRate: delivered ? (100 * onTime) / delivered : 0,
    failedRate: rows.length ? (100 * failed) / rows.length : 0,
  }
}
