import F from './facts.json'
import { money, naira, pct, signed } from '../lib/fmt.js'

const s = F.sales
const byMargin = [...s.regions].sort((a, b) => a.margin - b.margin)
const low = byMargin[0]
const othersMargin = (s.profit - low.profit) / (s.rev - low.rev)
const f = F.fin
const y5 = f.y2025
const y4 = f.y2024
const bsum = (t) => f.lines.filter((l) => l.Type === t).reduce((a, l) => a + l.Budget, 0)
const budgetOp = bsum('Revenue') - bsum('COGS') - bsum('Opex')
const rt = F.ret
const chans = Object.keys(rt).filter((k) => k !== 'All channels')
const bestCh = [...chans].sort((a, b) => rt[b].m1 - rt[a].m1)[0]
const worstCh = [...chans].sort((a, b) => rt[a].m1 - rt[b].m1)[0]
const share = (k) => rt[k].customers / rt['All channels'].customers

const SIM = 'Simulated data'

export const PROJECTS = [
  {
    slug: 'sales-performance-dashboard',
    title: 'Sales Performance Dashboard',
    kind: 'excel',
    tag: 'Excel dashboard',
    dataLabel: SIM,
    area: 'Sales and revenue analysis',
    summary: 'Where is growth coming from, and is discounting costing margin? A formula-driven Excel dashboard with drop-down filters.',
    tools: ['Microsoft Excel', 'SUMIFS / COUNTIFS', 'INDEX / MATCH', 'Conditional formatting', 'Excel charts'],
    problem: 'A fictional office-supplies business grew revenue year on year, but the owner cannot see which regions, categories and products drive profit, or whether heavy discounting is eroding margin.',
    objectives: ['Measure revenue, profit, margin, orders and average order value', 'Compare 2025 with 2024 by month, region and category', 'Find where discounting is hurting profitability', 'Give the owner one page that updates when filters change'],
    dataset: `1,500 simulated order lines from Jan 2024 to Dec 2025 for a fictional business: 4 regions, 4 categories and 16 products. The data was generated for this portfolio and is not real company data. The raw extract has ${s.clean.raw.toLocaleString()} rows and was cleaned down to ${s.clean.final.toLocaleString()}.`,
    sample: { cols: ['Order', 'Date', 'Region', 'Product', 'Qty', 'Unit price', 'Discount'], rows: s.sample.map((r) => [r[0], r[1], r[2], r[3], r[4], money(r[5], 2), pct(r[6], 0)]) },
    cleaning: [`Removed ${s.clean.dups} duplicate order IDs from the export`, `Removed ${s.clean.blank} rows with a blank quantity`, `Converted ${s.clean.dates} text dates (dd/mm/yyyy) into real Excel dates`, `Standardised ${s.clean.labels} region labels (case and trailing spaces)`, 'Added Revenue, COGS, Profit, Year and MonthNum as formula columns', 'Logged every step with row counts on a Cleaning_Log sheet'],
    method: ['Revenue = Quantity × Unit price × (1 − Discount); Profit = Revenue − COGS; Margin = Profit ÷ Revenue', 'SUMIFS and COUNTIFS summary tables on a Calc sheet feed every KPI and chart', 'Region, Category and Year drop-downs drive the criteria (a wildcard is used for "All")', 'Top-5 products ranked with RANK and INDEX/MATCH; data bars and a colour scale highlight performance'],
    kpis: [{ l: 'Revenue', v: money(s.rev) }, { l: 'Gross profit', v: money(s.profit), s: `${pct(s.margin)} margin` }, { l: 'Orders', v: s.orders.toLocaleString() }, { l: 'Avg order value', v: money(s.aov) }, { l: 'YoY growth', v: signed(s.yoy), s: '2025 vs 2024' }],
    insights: [
      `Revenue grew ${pct(s.yoy)} in 2025 (${money(s.rev25)} vs ${money(s.rev24)}).`,
      `${low.n} has the lowest margin at ${pct(low.margin)}, versus ${pct(othersMargin)} across the other regions.`,
      `${low.n === 'West' ? 'West' : 'The lowest-margin region'} discounts more: average discount ${pct(s.westDisc)} in the West versus ${pct(s.otherDisc)} elsewhere.`,
      `Orders with a discount of 15% or more earn a ${pct(s.hiDisc.margin)} margin, against ${pct(s.loDisc.margin)} for lighter discounts.`,
      `Q4 delivers ${pct(s.q4Share)} of 2025 revenue; the top 5 products produce ${pct(s.top5Share)} of profit.`,
    ],
    recs: ['Introduce a discount approval threshold of around 15% and review it region by region', `Investigate pricing and discount habits in ${low.n} before changing targets`, 'Plan stock and staffing early for the Q4 peak', 'Track discount rate against margin monthly on the dashboard'],
    viz: { type: 'image', src: '/images/sales-dashboard.png', alt: 'Screenshot of the Excel Sales Performance Dashboard sheet', caption: 'Screenshot of the Dashboard sheet in the Excel workbook (simulated data, all filters set to "All").' },
    download: { href: '/downloads/Sales_Performance_Dashboard.xlsx', label: 'Download the Excel workbook' },
    workbook: ['Dashboard: KPI cards, charts, top-5 products, region table, 3 drop-down filters', 'Raw_Data and Cleaning_Log: the messy extract and every cleaning step', 'Clean_Data: cleaned table with formula columns', 'Calc: SUMIFS summary tables behind every chart'],
    limits: 'Interactivity uses drop-down filters and formulas. PivotTables and slicers are not part of this workbook.',
  },
  {
    slug: 'financial-performance-dashboard',
    title: 'Financial Performance & Profitability Dashboard',
    kind: 'excel',
    tag: 'Excel dashboard',
    dataLabel: SIM,
    area: 'Financial performance and profitability',
    summary: 'Is growth translating into profit, and where are costs running over budget? A monthly P&L with budget variance in Excel.',
    tools: ['Microsoft Excel', 'SUMIFS', 'Budget variance', 'Conditional formatting', 'Excel charts'],
    problem: 'A fictional business grew revenue, but management needs to know whether profit kept pace and which cost lines are running over budget.',
    objectives: ['Build an income statement by month and by year', 'Calculate gross, operating and net margin', 'Compare actual with budget and flag unfavourable variances', 'Show the year selected in one dashboard'],
    dataset: `A simulated monthly general-ledger extract for a fictional business: 10 accounts across revenue, cost of goods sold and operating expenses, Jan 2024 to Dec 2025, with actual and budget amounts. Generated for this portfolio; not real company data. The raw extract has ${f.clean.raw} rows and was cleaned to ${f.clean.final}.`,
    sample: { cols: ['Month', 'Account', 'Type', 'Actual', 'Budget'], rows: f.sample.map((r) => [r[0], r[1], r[2], money(r[3]), money(r[4])]) },
    cleaning: [`Removed ${f.clean.dups} duplicate ledger lines`, `Standardised ${f.clean.names} account names (case and trailing spaces)`, `Converted ${f.clean.text} amounts stored as text (such as "$12,345") to numbers`, `Converted ${f.clean.dates} text months to real dates`, 'Added variance, favourable variance, Year and MonthNum as formulas', 'Logged every step on a Cleaning_Log sheet'],
    method: ['Monthly P&L on a PnL sheet built with SUMIFS on Account, Year and MonthNum', 'Gross profit = Revenue − COGS; Operating profit = Gross profit − Opex; Net profit = Operating profit − assumed tax', 'Favourable variance: Actual − Budget for revenue, Budget − Actual for costs', 'Year drop-down drives every KPI, chart and variance table; green/red conditional formatting flags variances'],
    kpis: [{ l: 'Revenue FY25', v: money(y5.rev), s: `${signed(f.yoy)} vs FY24` }, { l: 'Gross margin', v: pct(y5.gm) }, { l: 'Operating margin', v: pct(y5.om), s: `FY24: ${pct(y4.om)}` }, { l: 'Net profit', v: money(y5.np) }, { l: 'Net margin', v: pct(y5.nm) }],
    insights: [
      `Revenue grew ${pct(f.yoy)} to ${money(y5.rev)}, but finished ${pct(Math.abs(f.revVsBudget))} ${f.revVsBudget < 0 ? 'below' : 'above'} budget.`,
      `Gross margin held near ${pct(y5.gm)}; operating margin was ${pct(y5.om)} (${pct(y4.om)} in FY24).`,
      `Operating profit of ${money(y5.op)} was ${pct(1 - y5.op / budgetOp)} below its budget of ${money(budgetOp)}.`,
      `Marketing ran ${pct(f.mktQ4.pct)} over budget in Q4 (${money(f.mktQ4.actual)} vs ${money(f.mktQ4.budget)}).`,
      `Materials cost ${pct(f.matH2)} over budget in the second half, and ${f.worstOpex.n} was the largest dollar overspend among operating expenses (${money(-f.worstOpex.fav)}).`,
    ],
    recs: ['Review supplier pricing or selling prices for materials to protect gross margin', 'Require a return-on-spend case before marketing exceeds budget in peak months', 'Monitor payroll and overtime against plan each month', 'Add a monthly variance review using this dashboard structure'],
    viz: { type: 'image', src: '/images/finance-dashboard.png', alt: 'Screenshot of the Excel Financial Performance Dashboard sheet', caption: 'Screenshot of the Dashboard sheet in the Excel workbook (simulated data, year set to 2025).' },
    download: { href: '/downloads/Financial_Performance_Dashboard.xlsx', label: 'Download the Excel workbook' },
    workbook: ['Dashboard: KPI cards, charts and budget-variance table with a year drop-down', 'Assumptions: the simplified tax rate (an input, not a real tax calculation)', 'Raw_Ledger, Cleaning_Log and Clean_Ledger', 'PnL: full monthly income statement with FY actual, budget and variance'],
    limits: 'Tax is a simplified flat-rate assumption. Interactivity uses a drop-down filter; PivotTables and slicers are not part of this workbook.',
  },
  {
    slug: 'customer-retention-analysis',
    title: 'Customer Behaviour & Retention Analysis',
    kind: 'web',
    tag: 'Interactive web dashboard',
    dataLabel: SIM,
    area: 'Customer behaviour and retention',
    summary: 'Which acquisition channels bring customers who come back? Cohort retention explored interactively in the browser.',
    tools: ['Cohort analysis', 'Retention curves', 'Interactive web dashboard'],
    problem: 'A fictional online shop spends heavily on acquisition, but repeat purchasing looks weak. The team needs to know which channels bring customers who return.',
    objectives: ['Measure repeat purchase rate and retention at 1, 3 and 6 months', 'Compare acquisition channels', 'Estimate how concentrated revenue is among top customers', 'Recommend where to focus acquisition and retention spend'],
    dataset: `${rt['All channels'].customers.toLocaleString()} simulated customers acquired across 2025 through four channels (Email, Organic Search, Paid Social, Referral), with their monthly purchase activity through Dec 2025. Generated for this portfolio; not real customer data.`,
    sample: null,
    cleaning: ['Define a customer by first purchase month (the cohort)', 'Count a customer as retained in month N if they placed at least one order that month', 'Only count months that have fully elapsed for each cohort, so recent cohorts are not penalised', 'Keep each channel separate to avoid mixing different customer types'],
    method: ['Cohort table: customers by first-purchase month against months since first purchase', 'Retention % = active customers in month N ÷ cohort size', 'Repeat purchase rate = customers with at least one later order ÷ customers with a follow-up window', 'Revenue concentration = share of revenue from the top 20% of customers'],
    kpis: [{ l: 'Customers', v: rt['All channels'].customers.toLocaleString() }, { l: 'Repeat purchase rate', v: rt['All channels'].repeat + '%' }, { l: 'Month-1 retention', v: rt['All channels'].m1 + '%' }, { l: 'Month-6 retention', v: rt['All channels'].m6 + '%' }, { l: 'Top 20% revenue share', v: rt['All channels'].top20 + '%' }],
    insights: [
      `${bestCh} customers retain best: ${rt[bestCh].m1}% return in month 1 and ${rt[bestCh].repeat}% buy again.`,
      `${worstCh} retains worst at ${rt[worstCh].m1}% in month 1, yet supplies ${pct(share(worstCh), 0)} of customers.`,
      `Across all channels, retention drops sharply after month 1 (${rt['All channels'].m1}%) and then flattens (${rt['All channels'].m6}% at month 6).`,
      `The top 20% of customers generate about ${rt['All channels'].top20}% of revenue.`,
    ],
    recs: [`Review ${worstCh} spend and targeting; test cheaper ways to win a second order`, `Invest more in ${bestCh} and referral-style programmes`, 'Add a post-purchase flow in the first 30 days, where most drop-off happens', 'Track retention by channel monthly, not just total customers acquired'],
    viz: { type: 'explorer', explorer: 'retention' },
    limits: 'Built as a browser-based interactive visualization on simulated data. It is not an Excel dashboard.',
  },
  {
    slug: 'swift-dispatch-operations-dashboard',
    title: 'Swift Dispatch Lagos: Delivery Operations Dashboard',
    kind: 'excel',
    tag: 'Excel dashboard + web explorer',
    dataLabel: 'Practice dataset from a project brief',
    area: 'Business operations and performance',
    summary: 'Where are Lagos deliveries running late or failing? An Excel dashboard with PivotTables and slicers, plus an interactive browser recreation.',
    tools: ['Microsoft Excel', 'PivotTables', 'PivotCharts', 'Slicers'],
    problem: 'The operations manager wants one page to open every week showing volumes, revenue, how often deliveries are on time, and where problems are.',
    objectives: ['Build a one-page interactive Excel dashboard with 4 KPI cards and 4 charts', 'Use slicers (Zone, Service type, Quarter) that filter every KPI and chart at once', 'Identify the zones and service tiers where performance breaks down'],
    dataset: `Practice dataset supplied with a project brief: ${F.swift.orders} delivery orders, Jan to Jun 2026, 6 Lagos zones and 3 service tiers (Standard, Express, Same-Day). Treated as a practice dataset, not verified real-company data.`,
    sample: null,
    cleaning: ['The data was supplied clean, so the work was validation rather than cleaning', `Confirmed ${F.swift.orders} rows and no duplicate OrderIDs`, 'Left ActualHours and OnTimeFlag blank for the 17 failed orders on purpose, so late rates are not distorted', `Reconciled totals to the brief's checkpoints: revenue ${naira(F.swift.rev)}, on-time ${pct(F.swift.ontime)}, failed ${pct(F.swift.failed)}`],
    method: ['PivotTables on a Calc sheet feed the KPI cards and charts', 'On-time rate = average of OnTimeFlag (delivered orders only); failed rate = average of FailedFlag (all orders). Rates are never added together', 'PivotCharts: line for the monthly trend, bars for zone and service comparisons', 'Three slicers connected to every PivotTable so one click filters the whole page'],
    kpis: [{ l: 'Total orders', v: String(F.swift.orders) }, { l: 'Total revenue', v: naira(F.swift.rev) }, { l: 'On-time rate', v: pct(F.swift.ontime) }, { l: 'Failed-delivery rate', v: pct(F.swift.failed) }],
    insights: ['Ikorodu is the bottleneck: 22.1% on-time versus 76.6% in Ikeja, and a 12.8% failed rate, about 4× the 3.3% average. It handles 15% of orders and 17.5% of revenue.', 'Victoria Island is late rather than failing: 47.5% on-time with 0% failed. Its Same-Day (45%) and Standard (39%) tiers are weakest.', 'Network on-time rate dipped to 51.2% in April before recovering to 63.2% in June, while monthly orders grew from 78 to 96.', 'Standard delivery is 40.1% of revenue (₦795,900 from 292 orders). Same-Day has the lowest on-time rate of the three tiers (54.7%).'],
    recs: ['Review rider capacity and dispatch routing in Ikorodu, including dedicated peak-hour riders', 'Adjust Victoria Island dispatch buffers or promised times to match real transit conditions', 'Investigate what caused the April dip before the next peak period', 'Track the Same-Day on-time rate weekly, since it is a premium tier running below Standard'],
    viz: { type: 'explorer', explorer: 'swift', image: '/images/swift-dashboard.png', imageAlt: 'Screenshot of the Swift Dispatch Excel dashboard', imageCaption: 'Screenshot of the original Excel dashboard.' },
    download: { href: '/downloads/Swift_Dispatch_Dashboard.xlsx', label: 'Download the original Excel workbook' },
    workbook: ['Dashboard: KPI cards, pivot charts and slicers (Zone, Service type, Quarter)', 'Brief: the project scenario and requirements', 'Deliveries: the 508-row dataset', 'Calc: the PivotTables behind the dashboard'],
    limits: 'The interactive explorer below is a browser recreation computed from the same 508 rows. The Excel workbook is the original deliverable.',
  },
]

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug)
