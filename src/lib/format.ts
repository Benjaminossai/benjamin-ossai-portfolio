export const naira = (n: number) => '₦' + Math.round(n).toLocaleString('en-NG')
export const nairaShort = (n: number) =>
  n >= 1e6 ? `₦${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `₦${Math.round(n / 1e3)}K` : `₦${n}`
export const pct = (n: number) => `${n.toFixed(1)}%`
export const count = (n: number) => n.toLocaleString('en-NG')
