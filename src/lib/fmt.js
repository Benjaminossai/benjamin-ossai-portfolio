export const money = (n, d = 0) => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
export const naira = (n) => '₦' + Math.round(n).toLocaleString('en-US')
export const num = (n) => Math.round(n).toLocaleString('en-US')
export const pct = (x, d = 1) => (x * 100).toFixed(d) + '%'
export const signed = (x, d = 1) => (x >= 0 ? '+' : '') + (x * 100).toFixed(d) + '%'
export const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
