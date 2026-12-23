import { EXCEL_PROJECTS } from './excel-projects'

export interface Project {
  slug: string; title: string; short: string; category: string; finding: string; summary: string
  tools: string[]; period: string; sheet: string
  cover: string; coverSize: [number, number]; coverAlt: string
  shots: { src: string; alt: string; size: [number, number]; caption: string }[]
  facts: [string, string][]
  overview: string[]; problem: string[]; objectives: string[]; dataset: string[]
  columns: [string, string][]
  preparation: string[]; method: { step: string; detail: string }[]
  techniques: [string, string][]
  findings: { figure: string; title: string; detail: string }[]
  recommendations: { action: string; because: string }[]
  limits: string[]; learned: string[]
  /** Excel projects only: the file to download and what its dashboard measures. */
  workbook?: { file: string; name: string; size: string; controls: string; measures: string[] }
}

const img = (f: string) => `${import.meta.env.BASE_URL}images/${f}`

export const PROJECTS: Project[] = [
  {
    slug: 'citymart',
    title: 'CityMart Supermarket: retail sales analysis',
    short: 'CityMart Supermarket',
    category: 'Retail sales',
    finding: 'Weekends bring in 44% of revenue across five stores',
    summary: 'A sales analysis and executive dashboard for a Lagos supermarket chain, showing what sells, where, when and at what margin.',
    tools: ['Google Sheets', 'XLOOKUP', 'QUERY', 'Pivot tables'],
    period: '1 July to 14 December 2026',
    sheet: 'https://docs.google.com/spreadsheets/d/1sAD8_ujXKbTU28Ud9f-quAA52TgVg1WST0YEybQGAWU/edit?usp=sharing',
    cover: img('citymart-overview.webp'), coverSize: [956, 524],
    coverAlt: 'CityMart executive dashboard with five filters, KPI cards, revenue by store and revenue by month',
    shots: [
      { src: img('citymart-overview.webp'), size: [956, 524], alt: 'CityMart executive dashboard: filters, KPI cards, revenue by store and monthly revenue', caption: 'The top of the executive dashboard. Five drop-down filters drive every card, chart and written insight.' },
      { src: img('citymart-products.webp'), size: [956, 270], alt: 'Three bar charts: revenue by category, profit margin by category and top five products', caption: 'Category revenue beside category margin, so high sales and high profitability are not confused.' },
    ],
    facts: [['Revenue', '₦5.11M'], ['Gross profit', '₦1.29M'], ['Profit margin', '25.2%'], ['Sales lines', '990']],
    overview: [
      'CityMart is a fictional supermarket chain with five branches in Lagos. I joined its sales, product and store tables in Google Sheets, answered a set of business questions, and put the results on one dashboard the owner can filter.',
    ],
    problem: ['The owner wants to know what is selling, where, when and how customers pay, so the company can decide where to focus next year. The raw sales table holds only IDs, quantities and discounts, so it cannot answer those questions by itself.'],
    objectives: [
      'Measure total revenue, profit and overall margin.',
      'Compare the five stores and six product categories.',
      'Find the top products, the strongest full month and the busiest days.',
      'Turn the results into recommendations linked to a number.',
    ],
    dataset: ['The workbook has three source tables: Sales, Products and Stores. Each sales row is one product line on a receipt. All data is synthetic and was created for practice.'],
    columns: [['Sales', '990 lines with date, store, product, quantity, discount, payment method, customer type and shift'], ['Products', 'Name, category, supplier, unit cost and unit price'], ['Stores', 'Name, area, manager, opening date and size']],
    preparation: [
      'Looked up product and store details for every sales line, then calculated revenue after discount, cost, profit and margin.',
      'Merged inconsistent payment labels: “Card” and “POS” became “POS Card”, and “Transfer” became “Bank Transfer”.',
      'Noted three early rows whose dates read as February and March, outside the July to December period. They stay in the totals but not in the monthly comparison.',
      'Compared full months only (July to November), because December stops on the 14th.',
    ],
    method: [
      { step: 'Join', detail: 'Bring products and stores onto each sales line.' },
      { step: 'Calculate', detail: 'Work out revenue, cost and profit line by line.' },
      { step: 'Summarise', detail: 'Group by store, category, product, month and weekday.' },
      { step: 'Filter', detail: 'Flag the rows that match all five drop-downs.' },
      { step: 'Explain', detail: 'Write each answer beside its chart.' },
    ],
    techniques: [
      ['XLOOKUP', 'Match product and store IDs to their details'],
      ['QUERY', 'Group and rank revenue for each chart'],
      ['ARRAYFORMULA with IF', 'Clean labels and apply the five filters to 990 rows'],
      ['INDEX and MATCH', 'Pull out the best and worst months'],
      ['FILTER, UNIQUE, COUNTA', 'Count distinct records under the current filter'],
      ['Pivot tables', 'Summarise totals by store, category, product and month'],
    ],
    findings: [
      { figure: '44%', title: 'Weekends carry the week', detail: 'Saturday and Sunday brought in ₦2.26M of ₦5.11M. Sunday was the best day at ₦1.24M and Thursday the weakest at ₦0.35M.' },
      { figure: '39%', title: 'Household leads on revenue', detail: 'Household goods earned ₦1.98M and hold four of the top five products.' },
      { figure: '8.6%', title: 'Fresh Produce earns very little', detail: 'It sells about as much as Personal Care (₦0.60M each) but keeps 8.6% as profit, against 39.1%.' },
      { figure: '₦1.64M', title: 'Ikeja is the strongest branch', detail: 'Ikeja earned about 2.6 times as much as Ajah, the smallest at ₦0.63M.' },
      { figure: '+41%', title: 'November beat September', detail: 'November was the best full month at ₦1.02M. September was the lowest at ₦0.72M.' },
    ],
    recommendations: [
      { action: 'Put more staff on weekends', because: 'Two days bring in 44% of revenue.' },
      { action: 'Review Fresh Produce pricing and costs', because: 'Its 8.6% margin is the lowest of six categories.' },
    ],
    limits: ['Some receipt IDs appear under more than one store and customer type, so basket value per customer type is not reliable. I have left that comparison out of the findings.', 'The data is synthetic, so the results show the method and not a real company.'],
    learned: [
      'A category margin should be total profit divided by total revenue. Averaging the margin of each line gives a different answer: 18.3% instead of 17.9% for Dairy & Frozen.',
      'A partial month looks like a sales drop unless it is labelled or left out.',
      'An ID column needs checking before it is used to count customers or receipts.',
    ],
  },
  {
    slug: 'swift-dispatch',
    title: 'Swift Dispatch Lagos: delivery operations dashboard',
    short: 'Swift Dispatch Lagos',
    category: 'Delivery operations',
    finding: 'One zone explains more than half of all failed deliveries',
    summary: 'A one-page weekly dashboard for a delivery company, tracking volume, revenue, on-time rate and failed deliveries across six Lagos zones.',
    tools: ['Google Sheets', 'Pivot tables', 'Slicers', 'KPI scorecards'],
    period: 'January to June 2026',
    sheet: 'https://docs.google.com/spreadsheets/d/17TDuPqpeNNb1ZpRZUYnKGef_TOFcigQP7m-vSNxQyr8/edit?usp=sharing',
    cover: img('swift-overview.webp'), coverSize: [990, 485],
    coverAlt: 'Swift Dispatch dashboard with three slicers, four KPI cards, a monthly trend and on-time rate by zone',
    shots: [
      { src: img('swift-overview.webp'), size: [990, 485], alt: 'Swift Dispatch dashboard: slicers, KPI cards, monthly trend and on-time rate by zone', caption: 'The top of the dashboard. Zone, service and quarter slicers filter every card and chart together.' },
      { src: img('swift-insights.webp'), size: [990, 455], alt: 'Revenue by service type, failed-delivery rate by zone, written insights and metric definitions', caption: 'Written insights and metric definitions sit beside the charts, so a manager can check what each rate means.' },
    ],
    facts: [['Orders', '508'], ['Revenue', '₦1.98M'], ['On-time rate', '60.9%'], ['Failed rate', '3.3%']],
    overview: ['Swift Dispatch is a fictional delivery company serving six Lagos zones. I built a single dashboard page that shows how deliveries are going and where the problems are.'],
    problem: ['The operations manager wants one page to open every week, showing volumes, revenue, how often deliveries are on time, and where the problems are.'],
    objectives: [
      'Show order volume, revenue, on-time rate and failed-delivery rate at a glance.',
      'Compare the six zones on reliability.',
      'Track performance by month and revenue by service type.',
      'Let the manager filter everything at once.',
    ],
    dataset: ['One table with one row per delivery order. It is a practice dataset that came with a project brief.'],
    columns: [['Order', 'Order ID, date, zone and service type'], ['Timing', 'Promised hours and actual hours'], ['Outcome', 'Delivered or failed, with on-time and failed flags'], ['Value', 'Delivery fee in naira, zero if failed']],
    preparation: [
      'The dataset was supplied clean, so no corrections were needed.',
      'Kept the on-time flag blank for failed orders. A failed order was never delivered, so it is neither on time nor late.',
      'Grouped orders by month and quarter for the trend and the slicer.',
    ],
    method: [
      { step: 'Define', detail: 'Fix what each rate means before calculating it.' },
      { step: 'Pivot', detail: 'Build separate tables for totals, month, zone and service.' },
      { step: 'Chart', detail: 'Match each question to one chart.' },
      { step: 'Connect', detail: 'Link three slicers to every card and chart.' },
      { step: 'Explain', detail: 'Write the main insight in plain words.' },
    ],
    techniques: [
      ['Pivot tables', 'Feed all four cards and four charts from one source'],
      ['Average of a 0/1 flag', 'Calculate each rate without adding percentages'],
      ['Slicers', 'Filter by zone, service type and quarter together'],
      ['Scorecards', 'Show the four main KPIs first'],
      ['Combined trend chart', 'Compare order volume with on-time rate by month'],
    ],
    findings: [
      { figure: '22.1%', title: 'Ikorodu is the main bottleneck', detail: 'Fewer than one in four delivered orders arrived on time, against 76.6% in Ikeja.' },
      { figure: '10 of 17', title: 'Failures cluster in Ikorodu', detail: 'The zone handles 15% of orders but has 10 of the 17 failures, a 12.8% failure rate.' },
      { figure: '47.5%', title: 'Victoria Island is late, not failing', detail: 'No delivery failed there, but more than half arrived after the promised time.' },
      { figure: '51.2%', title: 'April was the low point', detail: 'On-time performance dipped in April, then recovered to 63.2% in June as volume reached its highest.' },
      { figure: '40.1%', title: 'Standard delivery leads revenue', detail: 'Standard earned ₦795,900 from 292 orders. Same-Day earned ₦595,800 from only 89.' },
    ],
    recommendations: [
      { action: 'Give Ikorodu dedicated riders at peak hours', because: 'It has the lowest on-time rate and most of the failures.' },
      { action: 'Review routing and rider capacity in Ikorodu', because: 'Both late and failed deliveries are high there.' },
      { action: 'Adjust dispatch buffers for Victoria Island', because: 'Orders arrive, but 52.5% of them arrive late.' },
    ],
    limits: ['Some groups are small. Ikorodu has 78 orders in six months, so one month in one zone can swing on a few deliveries.', 'The data shows where deliveries fail, not why. Finding the cause would need rider, route or traffic data.'],
    learned: [
      'The denominator decides what a rate means. On-time rate uses delivered orders, while failed rate uses every order.',
      'Rates cannot be added or averaged across zones. They have to be recalculated from the orders.',
      'Putting definitions on the dashboard means the reader does not have to guess.',
    ],
  },
]

PROJECTS.push(...EXCEL_PROJECTS)

/** Totals from the CityMart workbook (Calc_Data and Pivot Table 1 tabs). */
export const CITYMART = {
  total: 5112790,
  store: [['Ikeja', 1635060], ['Lekki', 1289515], ['Yaba', 879610], ['Surulere', 675672.5], ['Ajah', 632932.5]],
  category: [['Household', 1976437.5, 28.29], ['Dairy & Frozen', 1037785, 17.91], ['Fresh Produce', 603115, 8.57], ['Personal Care', 601010, 39.1], ['Beverages', 538502.5, 26.35], ['Snacks', 355940, 32.11]],
  product: [['Household 6', 537460], ['Household 3', 376915], ['Household 7', 343200], ['Household 1', 274025], ['Dairy 1', 262080]],
  month: [['Jul', 784193], ['Aug', 1009385], ['Sep', 720950], ['Oct', 883468], ['Nov', 1017442.5]],
  weekday: [['Mon', 518070], ['Tue', 467898], ['Wed', 775383], ['Thu', 345048], ['Fri', 745600], ['Sat', 1018730], ['Sun', 1242063]],
} as { total: number } & Record<'store' | 'category' | 'product' | 'month' | 'weekday', [string, number, number?][]>
