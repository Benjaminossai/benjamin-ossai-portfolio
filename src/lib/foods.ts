import raw from '../data/foods.json'

/**
 * NBS Selected Food Price Watch, December 2025 to May 2026. One entry per food:
 * n name, c category, u unit, p national price, b price a month before, y price a year before,
 * z price in each zone by month, h and l dearest and cheapest state by month.
 */
export interface Food { n: string; c: string; u: string; p: number[]; b: number[]; y: (number | null)[]; z: number[][]; h: [string, number][]; l: [string, number][] }
export const FOODS = raw as unknown as Food[]
export const FOOD_MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May']
export const FOOD_ZONES = ['North Central', 'North East', 'North West', 'South East', 'South South', 'South West']
export const FOOD_CATEGORIES = [...new Set(FOODS.map(f => f.c))].sort()
export const food = (name: string) => FOODS.find(f => f.n === name)!

export type Against = 'month' | 'year' | 'start'
/** Price in a zone, or the national average when zone is -1. */
export const price = (f: Food, m: number, zone = -1) => (zone < 0 ? f.p : f.z[zone])[m]
/** Change in percent. Null when NBS published nothing to compare with. */
export function change(f: Food, m: number, against: Against, zone = -1): number | null {
  const base = against === 'start' ? price(f, 0, zone) : zone < 0 ? (against === 'month' ? f.b[m] : f.y[m]) : against === 'month' && m ? f.z[zone][m - 1] : null
  return base ? 100 * (price(f, m, zone) / base - 1) : null
}
export const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length
/** NBS prints a move this small as 0.00, so it counts as no change. */
export const FLAT = 0.005
export const signed = (n: number) => `${n > FLAT ? '+' : n < -FLAT ? '−' : ''}${Math.abs(n).toFixed(Math.abs(n) > FLAT && Math.abs(n) < 0.095 ? 2 : 1)}%`

/** Six everyday foods that NBS prices per kilogram. */
export const STAPLES = ['Rice, local short-grain', 'Beans, brown', 'Garri, white', 'Yam tuber', 'Tomatoes, fresh', 'Onions, fresh']
export const basket = (names: string[], m: number, zone = -1) => names.reduce((t, n) => t + price(food(n), m, zone), 0)
