export interface Project {
  slug: string; title: string; short: string; category: string; finding: string; summary: string
  tools: string[]; period: string; periodNote?: string; sheet: string
  /** Executive summary at the top of the case study */
  brief: { problem: string; discovery: string; value: string }
  /** What a visitor finds behind each link. canCopy: the filters are cells, so using them needs an own copy. */
  evidence: { dashboard: string; workbook: string; shots: string; canCopy?: boolean }
  cover: string; coverSize: [number, number]; coverAlt: string
  shots: { src: string; alt: string; size: [number, number]; caption: string }[]
  facts: [string, string][]
  overview: string[]; problem: string[]; objectives: string[]; dataset: string[]
  columns: [string, string][]
  preparation: string[]; method: { step: string; detail: string }[]
  /** Name, what it did, and optionally the formula as used in the workbook */
  techniques: [string, string, string?][]
  /** Name, how it is calculated, result, plain meaning */
  measures: [string, string, string, string][]
  findings: { figure: string; title: string; detail: string; matters: string }[]
  questions: [string, string][]
  recommendations: { action: string; because: string; track: string }[]
  checks: string[]
  limits: string[]; learned: string[]
}

/** Direct Excel download of a shared Google Sheet. Always gives the current version. */
export const workbook = (p: Project) => p.sheet.replace(/\/edit.*/, '/export?format=xlsx')
/** Google's own "Make a copy" page for the sheet. */
export const ownCopy = (p: Project) => p.sheet.replace(/\/edit.*/, '/copy')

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
    periodNote: 'Totals include three rows dated February and March (₦12,270, 0.2% of revenue).',
    sheet: 'https://docs.google.com/spreadsheets/d/1gpYvr3p8tf3V3kNUXh0GWwVhXdF9zFVRkqYYAFnEsIQ/edit?usp=sharing&gid=1001#gid=1001', // gid: the dashboard tab
    brief: {
      problem: 'The owner could not see which stores, products and days make money. The raw sales table held only IDs, quantities and discounts.',
      discovery: 'Weekends bring in 44% of revenue. Fresh Produce sells as much as Personal Care, but keeps 8.6% as profit against 39.1%.',
      value: 'The owner knows which two days to staff and stock first, and which category to reprice. At the same sales, an 18% Fresh Produce margin would add about ₦57,000 of gross profit, or 4%.',
    },
    evidence: {
      dashboard: 'The executive dashboard: KPI cards, store, category and product charts, and written insights. Other tabs hold the 990 sales lines, the calculations and the product and store tables.',
      workbook: 'The same workbook as an .xlsx file, with the sales data, formulas and summary tables. Google-only features, such as QUERY, may not update in Excel.',
      shots: 'Two pictures of the original dashboard, for a quick look without leaving this page.',
      canCopy: true,
    },
    cover: img('citymart-overview.webp'), coverSize: [956, 524],
    coverAlt: 'CityMart executive dashboard with five filters, KPI cards, revenue by store and revenue by month',
    shots: [
      { src: img('citymart-overview.webp'), size: [956, 524], alt: 'CityMart executive dashboard: filters, KPI cards, revenue by store and monthly revenue', caption: 'The top of the executive dashboard. Five drop-down filters drive the cards, the charts and the figures in the written insights.' },
      { src: img('citymart-products.webp'), size: [956, 270], alt: 'Three bar charts: revenue by category, profit margin by category and top five products', caption: 'Category revenue beside category margin, so high sales and high profitability are not confused.' },
    ],
    facts: [['Revenue', '₦5.11M'], ['Gross profit', '₦1.29M'], ['Profit margin', '25.2%'], ['Sales lines', '990']],
    overview: [
      'CityMart is a fictional supermarket chain with five branches in Lagos. I joined its sales, product and store tables in Google Sheets, answered a set of business questions, and put the results on one dashboard the owner can filter.',
      'The analysis covers 990 sales lines worth ₦5.11M. It looks at the business from six sides: store, product category, single product, month, day of the week and payment method. For each one it asks how much was sold and, where it changes the answer, how much of that was kept as profit.',
    ],
    problem: ['The owner wants to know what is selling, where, when and how customers pay, so the company can decide where to focus next year. The raw sales table holds only IDs, quantities and discounts, so it cannot answer those questions by itself.', 'There is also a risk of reading it wrongly. A category can sell a lot and still earn very little, and a month that is only half finished can look like a collapse in sales. The analysis has to separate revenue from profit and compare like with like.'],
    objectives: [
      'Measure total revenue, profit and overall margin.',
      'Compare the five stores and six product categories.',
      'Find the top products, the strongest full month and the busiest days.',
      'See how customers pay.',
      'Turn the results into recommendations linked to a number.',
    ],
    dataset: ['The workbook has three source tables: Sales, Products and Stores. Each sales row is one product line on a receipt. The company and its sales are simulated.'],
    columns: [['Sales', '990 lines with date, store, product, quantity, discount, payment method, customer type and shift'], ['Products', 'Name, category, supplier, unit cost and unit price'], ['Stores', 'Name, area, manager, opening date and size']],
    preparation: [
      'Looked up product and store details for every sales line, then calculated revenue after discount, cost, profit and margin.',
      'Merged inconsistent payment labels: “Card” and “POS” became “POS Card”, and “Transfer” became “Bank Transfer”.',
      'Found three rows dated 9 February, 12 February and 7 March, outside the July to December period. The day and month may have been swapped, but the sheet cannot prove it, so I left the dates as recorded.',
      'Measured their effect: ₦12,270 of revenue, or 0.2%. They stay in the totals but not in the monthly comparison, and the overall margin is 25.2% with or without them.',
      'Compared full months only (July to November), because December stops on the 14th.',
    ],
    method: [
      { step: 'Join', detail: 'Use the product and store IDs to bring names, categories, costs, prices and areas onto each sales line.' },
      { step: 'Calculate', detail: 'Work out revenue after discount, then cost and profit, for every line before adding anything up.' },
      { step: 'Summarize', detail: 'Group the lines by store, category, product, month and weekday.' },
      { step: 'Filter', detail: 'Flag the rows that match all five drop-downs, so every card and chart uses the same rows.' },
      { step: 'Explain', detail: 'Write the answer in words beside its chart, with the number that supports it.' },
    ],
    techniques: [
      ['XLOOKUP', 'Match product and store IDs to their details', '=XLOOKUP(E2,Products!A:A,Products!B:B)'],
      ['INDEX and MATCH', 'Pull out the best and worst months', '=INDEX(P19:P23,MATCH(MAX(Q19:Q23),Q19:Q23,0))'],
      ['QUERY', 'Group and rank revenue for each chart', `=IFERROR(QUERY(A2:M991,"SELECT B, SUM(J) WHERE M = 1 GROUP BY B ORDER BY SUM(J) DESC LABEL B '', SUM(J) ''",0),{"No Data",0})`],
      ['ARRAYFORMULA with IF', 'Clean labels and apply the five filters to 990 rows', '=ARRAYFORMULA(IF((Sales!H2:H991="Card")+(Sales!H2:H991="POS"),"POS Card",IF(Sales!H2:H991="Transfer","Bank Transfer",Sales!H2:H991)))'],
      ['FILTER, UNIQUE, COUNTA', 'Count distinct records under the current filter'],
      ['Pivot tables', 'Summarize totals by store, category, product and month'],
    ],
    measures: [
      ['Revenue', 'Quantity × unit price, less the discount', '₦5,112,790', 'What customers paid.'],
      ['Gross profit', 'Revenue − (quantity × unit cost)', '₦1,287,790', 'What is left after paying for the goods. Rent, salaries and other running costs are not included.'],
      ['Profit margin', 'Total gross profit ÷ total revenue', '25.2%', 'About ₦25 is kept from every ₦100 sold.'],
      ['Revenue share', 'Group revenue ÷ total revenue', 'Varies', 'How much of the business one store, category or day represents.'],
    ],
    findings: [
      { figure: '44%', title: 'Weekends carry the week', detail: 'Saturday and Sunday brought in ₦2.26M of ₦5.11M. Sunday was the best day at ₦1.24M and Thursday the weakest at ₦0.35M.', matters: 'Two of seven days bring in close to half the money, so an empty shelf or a long queue at the weekend costs more than on any other day.' },
      { figure: '39%', title: 'Household leads on revenue', detail: 'Household goods earned ₦1.98M and hold four of the top five products.', matters: 'The company depends heavily on one category. Running out of a few household lines would be felt in the total: the five best sellers alone make 35% of revenue.' },
      { figure: '8.6%', title: 'Fresh Produce earns very little', detail: 'It sells about as much as Personal Care (₦0.60M each) but keeps 8.6% as profit, against 39.1%.', matters: 'Equal sales hide very different results. Personal Care produced ₦234,990 of profit and Fresh Produce ₦51,675.' },
      { figure: '₦1.64M', title: 'Ikeja is the strongest branch', detail: 'Ikeja earned about 2.6 times as much as Ajah, the smallest at ₦0.63M.', matters: 'Ikeja and Lekki together make 57% of revenue. The gap shows where most sales are, but not why. Store size, opening date and location may all play a part.' },
      { figure: '+41%', title: 'November beat September', detail: 'November was the best full month at ₦1.02M. September was the lowest at ₦0.72M.', matters: 'Sales rose in October and again in November. Five months is too short to call it a season, but it is a reason to plan stock early for the end of the year.' },
    ],
    recommendations: [
      { action: 'Put more staff and stock on weekends', because: 'Two days bring in 44% of revenue. Shift some hours from Thursday, the quietest day.', track: 'Weekend revenue and out-of-stock items, compared over eight weeks.' },
      { action: 'Review Fresh Produce pricing and costs', because: 'Its 8.6% margin is the lowest of six categories. At the same sales, an 18% margin would add about ₦57,000 of profit.', track: 'Category margin each month, and whether sales hold after a price change.' },
      { action: 'Give Personal Care more room', because: 'It makes 12% of revenue but 18% of gross profit, the best margin in the shop.', track: 'Personal Care revenue and margin in one or two test stores.' },
    ],
    questions: [
      ['How much did the company sell and keep?', 'It sold ₦5.11M and kept ₦1.29M as gross profit, a margin of 25.2%.'],
      ['Which store earns the most, and which the least?', 'Ikeja earns the most, at ₦1.64M or 32% of revenue. Ajah earns the least, at ₦0.63M or 12%.'],
      ['Which category sells most, and which is most profitable?', 'Household sells most, at ₦1.98M. Personal Care has the best margin, at 39.1%. They are not the same category, so both views are needed.'],
      ['What are the best-selling products?', 'Household 6 (₦537,460), Household 3 (₦376,915), Household 7 (₦343,200), Household 1 (₦274,025) and Dairy 1 (₦262,080).'],
      ['Which full month was strongest?', 'November, at ₦1.02M. That is about ₦296,000, or 41%, more than September, the lowest full month.'],
      ['Are weekends better than weekdays?', 'Yes. Across the whole period, Saturday and Sunday average ₦1.13M each, against ₦0.57M for each weekday.'],
      ['How do customers pay?', 'Mostly by cash and card, almost equally. Cash brings in ₦2.24M (44% of revenue), POS card ₦2.22M (43%) and bank transfer ₦0.65M (13%).'],
      ['Do members spend more per visit than walk-in customers?', 'This data cannot answer that safely. Some receipt IDs appear under both customer types, so a receipt cannot be tied to one kind of customer.'],
    ],
    checks: [
      'Store revenue adds up to ₦5,112,790, the same as the overall total. So does category revenue.',
      'Revenue for the seven weekdays adds up to the same total, within ₦2 of rounding.',
      'Profit for the six categories adds up to the total gross profit, within ₦1 of rounding.',
      'Margins are worked out from summed profit and summed revenue, never by averaging percentages.',
      'Counting receipts by customer type gives 462, but there are only 362 receipt IDs. That is how the receipt problem was found, and why the comparison was dropped.',
    ],
    limits: ['Some receipt IDs appear under more than one store and customer type, so basket value per customer type is not reliable. I have left that comparison out of the findings.', 'The original dashboard also shows 362 receipts and an average basket of ₦14,124. Both are counted from the same receipt IDs, so treat them as rough figures. Revenue, profit and margin do not depend on receipt IDs.', 'The data is synthetic, so the results show the method and not a real company.'],
    learned: [
      'A category margin should be total profit divided by total revenue. Averaging the margin of each line gives a different answer: 18.3% instead of 17.9% for Dairy & Frozen.',
      'A partial month looks like a sales drop unless it is labeled or left out.',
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
    sheet: 'https://docs.google.com/spreadsheets/d/17TDuPqpeNNb1ZpRZUYnKGef_TOFcigQP7m-vSNxQyr8/edit?usp=sharing&gid=1002#gid=1002', // gid: the dashboard tab
    brief: {
      problem: 'The operations manager had no single page showing how often deliveries arrive on time, or where they go wrong.',
      discovery: 'Ikorodu handles 15% of orders but has 10 of the 17 failed deliveries. Only 22.1% of its deliveries arrive on time, against 60.9% overall.',
      value: 'The manager knows where to act first. If Ikorodu matched the average of the other zones, about 31 more orders would arrive on time and the overall rate would rise to 67.1%.',
    },
    evidence: {
      dashboard: 'The weekly dashboard: four KPI cards, four charts, written insights and slicers for zone, service and quarter. Other tabs hold the 508 orders and the pivot tables.',
      workbook: 'The same workbook as an .xlsx file, with the order data, pivot tables and charts. Google-only features, such as slicers, may not update in Excel.',
      shots: 'Two pictures of the original dashboard, for a quick look without leaving this page.',
    },
    cover: img('swift-overview.webp'), coverSize: [1115, 547],
    coverAlt: 'Swift Dispatch dashboard with three slicers, four KPI cards, a monthly trend and on-time rate by zone',
    shots: [
      { src: img('swift-overview.webp'), size: [1115, 547], alt: 'Swift Dispatch dashboard: slicers, KPI cards, monthly trend and on-time rate by zone', caption: 'The top of the dashboard. Zone, service and quarter slicers filter every card and chart together.' },
      { src: img('swift-insights.webp'), size: [1115, 513], alt: 'Revenue by service type, failed-delivery rate by zone, written insights and metric definitions', caption: 'Written insights and metric definitions sit beside the charts, so a manager can check what each rate means.' },
    ],
    facts: [['Orders', '508'], ['Revenue', '₦1.98M'], ['On-time rate', '60.9%'], ['Failed rate', '3.3%']],
    overview: ['Swift Dispatch is a fictional delivery company serving six Lagos zones. I built a single dashboard page that shows how deliveries are going and where the problems are.', 'It covers 508 orders from January to June 2026, worth ₦1.98M. The headline is simple: about six in ten deliveries arrive on time. The useful part is what sits underneath, because one zone behaves very differently from the other five.'],
    problem: ['The operations manager wants one page to open every week, showing volumes, revenue, how often deliveries are on time, and where the problems are.', 'A single average is not enough for that. A company-wide on-time rate can hide one zone that is failing, and a late parcel is a different problem from one that never arrives. The page has to keep those apart and let the manager look at one zone or service at a time.'],
    objectives: [
      'Show order volume, revenue, on-time rate and failed-delivery rate at a glance.',
      'Compare the six zones on reliability.',
      'Track performance by month and revenue by service type.',
      'Let the manager filter everything at once.',
    ],
    dataset: ['One table with one row per delivery order. The company and its orders are simulated.'],
    columns: [['Order', 'Order ID, date, zone and service type'], ['Timing', 'Promised hours and actual hours'], ['Outcome', 'Delivered or failed, with on-time and failed flags'], ['Value', 'Delivery fee in naira, zero if failed']],
    preparation: [
      'The dataset was supplied clean, so no corrections were needed.',
      'Kept the on-time flag blank for failed orders. A failed order was never delivered, so it is neither on time nor late.',
      'Grouped orders by month and quarter for the trend and the slicer.',
    ],
    method: [
      { step: 'Define', detail: 'Fix what each rate means, and which orders count in it, before calculating anything.' },
      { step: 'Pivot', detail: 'Build separate pivot tables for the totals, months, zones and service types.' },
      { step: 'Chart', detail: 'Match each question to one chart: a line for change over time, bars for comparing groups.' },
      { step: 'Connect', detail: 'Read every card and chart from the order table, so the zone, service and quarter slicers filter them all.' },
      { step: 'Explain', detail: 'Write the main insight and the metric definitions on the page itself.' },
    ],
    techniques: [
      ['Chart aggregation', 'Count, sum or average the orders directly inside each card and chart'],
      ['Pivot tables', 'Summarize the same orders by month, zone and service, to check the dashboard totals'],
      ['Average of a 0/1 flag', 'Calculate each rate without adding percentages'],
      ['Slicers', 'Filter by zone, service type and quarter together'],
      ['Scorecards', 'Show the four main KPIs first'],
      ['Combined trend chart', 'Compare order volume with on-time rate by month'],
    ],
    measures: [
      ['On-time rate', 'On-time orders ÷ delivered orders', '60.9%', '299 of 491 delivered orders arrived within the promised hours.'],
      ['Failed rate', 'Failed orders ÷ all orders', '3.3%', '17 of 508 orders were never delivered.'],
      ['Revenue', 'Sum of delivery fees', '₦1,984,800', 'A failed order earns nothing, so it counts as zero.'],
      ['Average fee', 'Revenue ÷ delivered orders', '₦4,042', 'What one completed delivery brings in.'],
      ['Hours late', 'Actual hours − promised hours', '1.6 (median)', 'For late orders only. Half of them were later than this and half were less late.'],
    ],
    findings: [
      { figure: '22.1%', title: 'Ikorodu is the main bottleneck', detail: 'Fewer than one in four delivered orders arrived on time, against 76.6% in Ikeja.', matters: 'The problem is there in all three services: Standard, Express and Same-Day are all below 27% on time in Ikorodu. That points to the zone and not to one type of order.' },
      { figure: '10 of 17', title: 'Failures cluster in Ikorodu', detail: 'The zone handles 15% of orders but has 10 of the 17 failures, a 12.8% failure rate.', matters: 'The other five zones fail 1.6% of orders between them. A failed order earns no fee and leaves a customer without a parcel.' },
      { figure: '47.5%', title: 'Victoria Island is late, not failing', detail: 'No delivery failed there, but more than half arrived after the promised time.', matters: 'This needs a different fix from Ikorodu. Standard orders are the weakest part, at 39.4% on time, so the timing plan is the place to look.' },
      { figure: '51.2%', title: 'April was the low point', detail: 'On-time performance dipped in April, then recovered to 63.2% in June as volume reached its highest.', matters: 'June was the busiest month, with 96 orders, and still beat April. More orders did not simply mean more delays.' },
      { figure: '40.1%', title: 'Standard delivery leads revenue', detail: 'Standard earned ₦795,900 from 292 orders. Same-Day earned ₦595,800 from only 89.', matters: 'A Same-Day delivery brings in about ₦6,900, against ₦2,800 for Standard. It is also the least punctual service, at 54.7% on time, so the best-paying customers wait past the promise most often.' },
    ],
    recommendations: [
      { action: 'Give Ikorodu dedicated riders at peak hours', because: 'It has the lowest on-time rate and most of the failures. If it matched the average of the other zones, about 31 more orders would arrive on time and the overall rate would rise from 60.9% to 67.1%.', track: 'Ikorodu on-time rate and failed orders, every week.' },
      { action: 'Record why each order fails', because: 'The data shows that 10 of 17 failures are in Ikorodu, but not the cause. A short reason code would show whether it is routing, address or rider capacity.', track: 'Share of failed orders with a reason recorded.' },
      { action: 'Adjust dispatch buffers for Victoria Island', because: 'Orders arrive, but 52.5% of them arrive late. Start with Standard orders, where only 39.4% are on time.', track: 'Victoria Island on-time rate by service.' },
    ],
    questions: [
      ['How many orders came in, and what were they worth?', '508 orders worth ₦1,984,800. Of these, 491 were delivered and 17 failed.'],
      ['How often are deliveries on time?', '299 of the 491 delivered orders were on time, which is 60.9%.'],
      ['When an order is late, how late is it?', 'Usually not by much. Of the 192 late orders, 83 were within one hour of the promise and 115 were within two. The worst was 15.6 hours over.'],
      ['Which zone needs attention first?', 'Ikorodu. It has the lowest on-time rate (22.1%), the highest failed rate (12.8%) and more late orders than any other zone (53).'],
      ['Which service is least reliable?', 'Same-Day, at 54.7% on time. Express reaches 61.5% and Standard 62.5%.'],
      ['Which service earns the most?', 'Standard, with 40.1% of revenue from 57% of orders. Same-Day earns 30.0% from only 17.5% of orders.'],
      ['Is performance improving?', 'Not clearly. The on-time rate fell from 66.7% in January to 51.2% in April, then returned to 63.2% by June. Failed orders dropped to one in June.'],
    ],
    checks: [
      'Orders, failed orders and revenue give the same totals whether they are added by zone, by service or by month: 508, 17 and ₦1,984,800.',
      'The on-time flag was compared with the hours on every delivered order. All 491 agree: an order is on time only when the actual hours are within the promised hours.',
      'All 17 failed orders have zero revenue and no delivery time, as the definition requires.',
      'Overall rates are worked out from order counts, never by averaging the rates of the zones.',
    ],
    limits: ['Some groups are small. Ikorodu has 78 orders in six months, so one month in one zone can swing on a few deliveries.', 'The data shows where deliveries fail, not why. Finding the cause would need rider, route or traffic data.'],
    learned: [
      'The denominator decides what a rate means. On-time rate uses delivered orders, while failed rate uses every order.',
      'Rates cannot be added or averaged across zones. They have to be recalculated from the orders.',
      'Putting definitions on the dashboard means the reader does not have to guess.',
    ],
  },
]

/** Gross profit by category, from the CityMart workbook. */
export const CITYMART_PROFIT: Record<string, number> = { Household: 559058, 'Dairy & Frozen': 185865, 'Fresh Produce': 51675, 'Personal Care': 234990, Beverages: 141903, Snacks: 114300 }

/** Totals from the CityMart workbook (Calc_Data and Pivot Table 1 tabs). */
export const CITYMART = {
  total: 5112790, profit: 1287790,
  store: [['Ikeja', 1635060], ['Lekki', 1289515], ['Yaba', 879610], ['Surulere', 675672.5], ['Ajah', 632932.5]],
  category: [['Household', 1976437.5, 28.29], ['Dairy & Frozen', 1037785, 17.91], ['Fresh Produce', 603115, 8.57], ['Personal Care', 601010, 39.1], ['Beverages', 538502.5, 26.35], ['Snacks', 355940, 32.11]],
  product: [['Household 6', 537460], ['Household 3', 376915], ['Household 7', 343200], ['Household 1', 274025], ['Dairy 1', 262080]],
  month: [['Jul', 784193], ['Aug', 1009385], ['Sep', 720950], ['Oct', 883468], ['Nov', 1017442.5]],
  weekday: [['Mon', 518070], ['Tue', 467898], ['Wed', 775383], ['Thu', 345048], ['Fri', 745600], ['Sat', 1018730], ['Sun', 1242063]],
  payment: [['Cash', 2239112.5], ['POS card', 2218877.5], ['Bank transfer', 654800]],
} as { total: number; profit: number } & Record<'store' | 'category' | 'product' | 'month' | 'weekday' | 'payment', [string, number, number?][]>
