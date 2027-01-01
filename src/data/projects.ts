export interface Project {
  slug: string; title: string; short: string; category: string; finding: string; summary: string
  tools: string[]; period: string; periodNote?: string
  /** The Google Sheet, if the project lives there. */
  sheet?: string
  /** Where the data comes from, for the case study header. */
  source: string
  builtIn: 'Google Sheets' | 'Microsoft Excel' | 'SQL'
  /** Executive summary at the top of the case study */
  brief: { problem: string; discovery: string; value: string }
  /** What a visitor finds behind each link. locked: the filters are cells, so a visitor who can only view cannot use them. */
  evidence: { dashboard: string; shots: string; locked?: boolean }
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
    source: 'Fictional company, simulated data.',
    builtIn: 'Google Sheets',
    periodNote: 'Totals include three rows dated February and March (₦12,270, 0.2% of revenue).',
    sheet: 'https://docs.google.com/spreadsheets/d/1gpYvr3p8tf3V3kNUXh0GWwVhXdF9zFVRkqYYAFnEsIQ/edit?usp=sharing&gid=1001#gid=1001', // gid: the dashboard tab
    brief: {
      problem: 'The owner could not see which stores, products and days make money. The raw sales table held only IDs, quantities and discounts.',
      discovery: 'Weekends bring in 44% of revenue. Fresh Produce sells as much as Personal Care, but keeps 8.6% as profit against 39.1%.',
      value: 'The owner knows which two days to staff and stock first, and which category to reprice. At the same sales, an 18% Fresh Produce margin would add about ₦57,000 of gross profit, or 4%.',
    },
    evidence: {
      dashboard: 'The executive dashboard: KPI cards, store, category and product charts, and written insights. Other tabs hold the 990 sales lines, the calculations and the product and store tables.',
      shots: 'Two pictures of the original dashboard, for a quick look without leaving this page.',
      locked: true,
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
    source: 'Fictional company, simulated data.',
    builtIn: 'Google Sheets',
    sheet: 'https://docs.google.com/spreadsheets/d/17TDuPqpeNNb1ZpRZUYnKGef_TOFcigQP7m-vSNxQyr8/edit?usp=sharing&gid=1002#gid=1002', // gid: the dashboard tab
    brief: {
      problem: 'The operations manager had no single page showing how often deliveries arrive on time, or where they go wrong.',
      discovery: 'Ikorodu handles 15% of orders but has 10 of the 17 failed deliveries. Only 22.1% of its deliveries arrive on time, against 60.9% overall.',
      value: 'The manager knows where to act first. If Ikorodu matched the average of the other zones, about 31 more orders would arrive on time and the overall rate would rise to 67.1%.',
    },
    evidence: {
      dashboard: 'The weekly dashboard: four KPI cards, four charts, written insights and slicers for zone, service and quarter. Other tabs hold the 508 orders and the pivot tables.',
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
  {
    slug: 'food-prices',
    title: 'Nigeria Food Price Watch: national price analysis',
    short: 'Nigeria Food Price Watch',
    category: 'Consumer prices',
    finding: 'Food prices turned upward in February',
    summary: 'An interactive Excel dashboard that tracks 42 foods across Nigeria’s six zones, using official figures from the National Bureau of Statistics.',
    tools: ['Microsoft Excel', 'Slicers', 'Pivot tables', 'SUMIFS and INDEX/MATCH'],
    period: 'December 2025 to May 2026',
    source: 'Real data from the National Bureau of Statistics (NBS), Selected Food Price Watch.',
    builtIn: 'Microsoft Excel',
    brief: {
      problem: 'NBS publishes food prices as a separate file each month. Nobody can see from one file whether prices are turning, or which zone pays most.',
      discovery: 'In December, 35 of 42 foods were getting cheaper. By February all 42 were rising. Tomatoes ended May 47.6% above December.',
      value: 'A buyer can see what to watch and where. One kilogram each of six everyday foods cost ₦10,740 in the South East in May, against about ₦8,020 in the North East and North West.',
    },
    evidence: {
      dashboard: 'A web version of the analysis, with filters for month, comparison, place, category and food. It uses the same NBS figures as the workbook.',
      shots: 'Two pictures of the Excel dashboard, for a quick look without leaving this page.',
    },
    cover: img('food-overview.webp'), coverSize: [1400, 915],
    coverAlt: 'Excel dashboard with KPI cards, rising and falling foods, a heat map by category and a monthly count',
    shots: [
      { src: img('food-overview.webp'), size: [1400, 915], alt: 'Excel dashboard: KPI cards, foods rising fastest and slowest, a category heat map and a monthly count of rising and falling foods', caption: 'The main panel of the Excel dashboard. In Excel, buttons for month, comparison, place, category and food sit to its left and control everything shown.' },
      { src: img('food-spotlight.webp'), size: [1400, 513], alt: 'Food spotlight for tomatoes: price card, monthly price against a year earlier, a comparison with yam and prices in six zones', caption: 'The food spotlight. It shows one food in detail, compares up to three foods from the same starting point, and prices the food in all six zones.' },
    ],
    facts: [['Foods tracked', '42'], ['Zone prices', '1,512'], ['Dearer than December', '38 of 42'], ['Tomatoes since December', '+47.6%']],
    overview: [
      'Every month the National Bureau of Statistics publishes average prices for a fixed list of foods, for the whole country and for each of its six zones. This project joins six of those releases into one workbook and turns them into a dashboard anyone can explore.',
      'The monthly rises were mostly small: in May, 29 of the 42 foods rose by less than 1%. What stands out is how widespread they were, and how much depends on the zone and the food.',
    ],
    problem: [
      'A caterer, a shop owner or a family planning a budget needs three answers: what is getting dearer, how today compares with last year, and whether another part of the country pays less. The NBS files hold the numbers, but each month arrives as its own workbook, with zones laid out across columns and state names and prices packed into one cell.',
      'The comparison chosen also changes the story. In May every food cost more than in April, yet 20 of the 42 still cost less than a year earlier. A dashboard that shows only one of those views would mislead.',
    ],
    objectives: [
      'Join six monthly releases into one clean, traceable table.',
      'Show which foods rose and fell, against last month, last year and December.',
      'Compare the six zones on the same food and the same basket.',
      'Flag figures that need care instead of hiding them.',
      'Let the user filter the whole dashboard with one click.',
    ],
    dataset: ['Six Excel files from the NBS Selected Food Price Watch, December 2025 to May 2026, checked against the six PDF reports. This is real, published data. The seven food categories were made for this project and are not NBS categories.'],
    columns: [['National', '252 rows: 42 foods over 6 months, with prices for this month, last month and a year earlier'], ['Zones', '1,512 prices: 42 foods, 6 zones and 6 months'], ['States', 'Only the dearest and cheapest state for each food and month']],
    preparation: [
      'Stacked the six files into two raw sheets, keeping the source file, sheet and row number beside every figure.',
      'Reshaped the zone prices from six columns into one row per food, zone and month, so pivots and formulas can use them.',
      'Mapped inconsistent labels to clean names, such as “Irish Potatoe” and “Cat fresh fish”, without changing the raw sheets.',
      'Split cells such as “Lagos (1974.81)” into a state and a price.',
      'Left 15 missing December 2024 prices blank. They were not estimated.',
      'Kept and flagged unusual figures. Frozen Titus rose 20.6% in May after months of small moves, and its cheapest state price went from exactly ₦5,100 to exactly ₦7,000.',
    ],
    method: [
      { step: 'Stack', detail: 'Bring six monthly files together, with a trail back to each source cell.' },
      { step: 'Clean', detail: 'Standardize names, split packed cells and reshape zones into rows.' },
      { step: 'Compare', detail: 'Measure every price against last month, last year and December 2025.' },
      { step: 'Connect', detail: 'Let slicers filter small control lists that every formula reads.' },
      { step: 'Check', detail: 'Test the results against the figures NBS itself published.' },
    ],
    techniques: [
      ['Slicers with SUBTOTAL', 'Detect which buttons are picked, because SUBTOTAL ignores rows a slicer has hidden', '=SUBTOTAL(103,A5)'],
      ['INDEX and MATCH', 'Turn each NBS label into a clean name', "=INDEX('Item Map'!$B$5:$B$47,MATCH('Raw National'!$E$5,'Item Map'!$A$5:$A$47,0))"],
      ['MID and FIND', 'Pull the price out of a cell that also holds a state name', `=VALUE(MID('Raw National'!$K$5,FIND("(",'Raw National'!$K$5)+1,FIND(")",'Raw National'!$K$5)-FIND("(",'Raw National'!$K$5)-1))`],
      ['LARGE', 'Rank the foods that rose most in the current view', '=IF(A72<=COUNT($R$27:$R$68),LARGE($R$27:$R$68,A72),"")'],
      ['COUNTIFS', 'Count how many foods rose each month', '=COUNTIFS($C$27:$C$68,">0",J$27:J$68,">"&$B$19)'],
      ['Pivot tables', 'Average the price index by category, zone and month'],
      ['Conditional formatting', 'Colour the heat map from blue (cheaper) to red (dearer)'],
    ],
    measures: [
      ['Change from last month', 'This month’s price ÷ last month’s price − 1', '+2.2%', 'The average across 42 foods in May. Tomatoes and frozen Titus account for much of it: the middle food rose 0.5%.'],
      ['Change from last year', 'This month’s price ÷ the same month last year − 1', '−3.6%', 'The average in May. Beans, garri and maize were far cheaper than in May 2025.'],
      ['Change since December', 'This month’s price ÷ the December 2025 price − 1', '+4.9%', 'The average rise over five months.'],
      ['Price index', 'Price ÷ the December price × 100', '100 = December', 'Puts foods with different units and prices on one scale.'],
      ['Six-staple basket', '1 kg each of local rice, brown beans, white garri, yam, tomatoes and onions', '₦9,151', 'The national cost in May, up from ₦8,156 in December.'],
    ],
    findings: [
      { figure: '35 → 0', title: 'Falling prices disappeared by February', detail: 'In December 35 of 42 foods were getting cheaper. In January it was 27, and in February none. March had one, and April and May none.', matters: 'A single average would show a small rise. Counting the foods shows the change reached the whole market.' },
      { figure: '+47.6%', title: 'Tomatoes rose most', detail: 'From ₦1,057 to ₦1,561 per kilogram between December and May. Most of that came in May alone, at +32.5%.', matters: 'A budget built on April prices would already be wrong for tomatoes. The files do not give a cause, so none is claimed here.' },
      { figure: '−43.6%', title: 'Beans were still far cheaper than last year', detail: 'Brown beans averaged ₦1,345 in May, against ₦2,385 a year earlier. Yellow garri was down 39.8% and white maize 32.9%.', matters: 'Prices can be rising month by month and still sit well below last year. Both comparisons are needed.' },
      { figure: '34%', title: 'The same staples cost more in the South East', detail: 'One kilogram each of six staples cost ₦10,740 there in May, against ₦8,021 in the North East and ₦8,022 in the North West.', matters: 'The South East was also the dearest zone for 15 of the 42 foods, more than any other.' },
      { figure: '2×', title: 'Beans and maize show the widest gaps', detail: 'White maize cost 2.1 times as much in the South South as in the North East. Brown beans cost 2.0 times as much in the South West as in the North East.', matters: 'For these two foods, where you buy matters more than when you buy.' },
    ],
    recommendations: [
      { action: 'Compare northern suppliers for beans and maize', because: 'Average prices in the North East are about half those in the dearest zones. Transport has to be added before deciding.', track: 'Delivered cost per kilogram, not market price alone.' },
      { action: 'Budget for tomatoes separately', because: 'One month added 32.5%, while most foods moved by less than 1%. An average across all foods hides that.', track: 'Tomato price each month, with a set limit that triggers a menu or supplier change.' },
      { action: 'Review food budgets monthly, against two baselines', because: 'In May all 42 foods cost more than in April, but 20 cost less than a year before.', track: 'Change from last month and from last year, side by side.' },
    ],
    questions: [
      ['Are food prices rising or falling?', 'Rising, but mostly slowly. All 42 foods cost more in May than in April, and 29 of them rose by less than 1%.'],
      ['Which foods rose most in May?', 'Tomatoes (+32.5%), frozen Titus (+20.6%), ginger (+5.8%) and yam (+5.8%). The Titus figure is flagged and should be checked.'],
      ['Is food cheaper than a year ago?', 'It depends on the food. 20 of 42 were cheaper than in May 2025, led by beans, garri and maize. All seven fish items were dearer.'],
      ['Which foods ended below their December price?', 'Only four: semovita (−4.6%), palm oil (−1.2%), groundnut oil (−0.4%) and vegetable oil (−0.3%).'],
      ['Which zone pays most for everyday staples?', 'The South East, at ₦10,740 for one kilogram each of six staples. The North East and North West pay least, at about ₦8,020.'],
      ['Which state is the cheapest overall?', 'This data cannot answer that. NBS publishes only the dearest and cheapest state for each food, not a price for every state.'],
    ],
    checks: [
      'Every price in the clean sheets adds up to the same total as the raw NBS sheets.',
      'The monthly changes, and the January to May yearly changes, match the percentages NBS published.',
      'National prices match the zone averages once each zone is weighted by its number of states.',
      'More than 1,600 dashboard views were recalculated and compared with the original files, with no mismatches.',
      'Twelve live checks inside the workbook turn to FAIL if a figure is changed by accident.',
    ],
    limits: [
      'Averages here count every food equally, so they are not official inflation. NBS weights foods by what households spend.',
      'State prices cover only the highest and lowest state for each food.',
      'NBS says it changed its price basket, so December 2024 prices may not be fully comparable.',
      'Six months is too short to prove a seasonal pattern, and the files do not explain why a price moved.',
    ],
    learned: [
      'Counting how many items moved can show a turning point that an average hides.',
      'The baseline changes the story, so a price report needs more than one.',
      'An unusual figure should be flagged and kept, not quietly removed.',
    ],
  },
  {
    "slug": "sql-practice",
    "title": "Delivery orders: SQL practice analysis",
    "short": "Delivery SQL Analysis",
    "category": "SQL practice",
    "finding": "One cancelled laptop is most of the money lost",
    "summary": "A beginner SQL practice project that answers a manager’s questions about 20 delivery orders: what was delivered, who delivered it and what it was worth.",
    "tools": [
      "SQL",
      "DB Browser for SQLite",
      "GROUP BY",
      "Aggregate functions"
    ],
    "period": "January to March",
    "source": "Practice exercise, simulated data.",
    "builtIn": "SQL",
    "brief": {
      "problem": "A manager wants to know how much money the deliveries really made, who delivered the most and what was lost.",
      "discovery": "Of ₦357,000 lost to cancelled and returned orders, one cancelled laptop accounts for ₦310,000.",
      "value": "Confirming large orders before dispatch is a sensible first step, because one cancellation can outweigh many small sales."
    },
    "evidence": {
      "dashboard": "Queries you can run through by question, each with its output.",
      "shots": ""
    },
    "cover": "",
    "coverSize": [
      1,
      1
    ],
    "coverAlt": "",
    "shots": [],
    "facts": [
      [
        "Orders",
        "20"
      ],
      [
        "Money made",
        "₦1.34M"
      ],
      [
        "Delivered",
        "15"
      ],
      [
        "Money lost",
        "₦357K"
      ]
    ],
    "overview": [
      "This is a practice project from my first weeks of learning SQL. I worked through a manager’s questions on a small table of delivery orders, using DB Browser.",
      "It is deliberately small. The aim is to turn a plain question into the right query."
    ],
    "problem": [
      "A list of orders does not say how much money came in. Cancelled and returned orders sit beside delivered ones, so adding up every amount would overstate sales."
    ],
    "objectives": [
      "Separate delivered orders from cancelled and returned ones.",
      "Find the money made and the money lost.",
      "Compare riders, cities, items and months."
    ],
    "dataset": [
      "One table called deliveries with 20 simulated orders from January to March. Amounts are in naira."
    ],
    "columns": [
      [
        "id",
        "Order number"
      ],
      [
        "customer",
        "Who ordered"
      ],
      [
        "city",
        "Lagos, Abuja, Enugu or Ibadan"
      ],
      [
        "rider",
        "Who carried the order"
      ],
      [
        "item",
        "Phone, shoe, bag, laptop or watch"
      ],
      [
        "amount",
        "Order value in naira"
      ],
      [
        "status",
        "Delivered, Cancelled or Returned"
      ],
      [
        "month",
        "January, February or March"
      ]
    ],
    "preparation": [
      "Created the table and inserted the 20 orders.",
      "Decided that only delivered orders count as money made."
    ],
    "method": [
      {
        "step": "Read",
        "detail": "Work out what the question is really asking."
      },
      {
        "step": "Filter",
        "detail": "Keep the rows that count with WHERE."
      },
      {
        "step": "Group",
        "detail": "Use GROUP BY when the answer is needed per rider, city or month."
      },
      {
        "step": "Sort",
        "detail": "Put the answer on top with ORDER BY and LIMIT."
      },
      {
        "step": "Check",
        "detail": "Compare the result with the rows in the table."
      }
    ],
    "techniques": [
      [
        "WHERE with AND / OR",
        "Chose which orders count",
        "WHERE status = 'Delivered' AND city = 'Lagos'"
      ],
      [
        "GROUP BY",
        "Made one total per rider, city, item or month",
        "SELECT city, SUM(amount) FROM deliveries GROUP BY city"
      ],
      [
        "COUNT, SUM and AVG",
        "Counted, added and averaged orders",
        "SELECT COUNT(*), SUM(amount), AVG(amount) FROM deliveries"
      ],
      [
        "ORDER BY and LIMIT",
        "Ranked results and kept the top ones",
        "ORDER BY amount DESC LIMIT 3"
      ]
    ],
    "measures": [
      [
        "Money made",
        "Sum of amount for delivered orders",
        "₦1,338,000",
        "Cancelled and returned orders are left out."
      ],
      [
        "Money lost",
        "Sum of amount for cancelled and returned orders",
        "₦357,000",
        "Value that was ordered but not earned."
      ],
      [
        "Delivered orders",
        "Count of rows marked Delivered",
        "15 of 20",
        "Five orders were cancelled or returned."
      ],
      [
        "Average delivered order",
        "Money made ÷ delivered orders",
        "₦89,200",
        "What a completed order is worth on average."
      ]
    ],
    "findings": [
      {
        "figure": "₦310K",
        "title": "One cancellation dominates the loss",
        "detail": "A single cancelled laptop in Lagos is ₦310,000 of the ₦357,000 lost.",
        "matters": "High-value orders deserve a confirmation step."
      },
      {
        "figure": "56%",
        "title": "Laptops earn the most",
        "detail": "Delivered laptops brought in ₦755,000 of ₦1,338,000.",
        "matters": "A few large items drive most of the money."
      },
      {
        "figure": "₦762K",
        "title": "March beat January",
        "detail": "Delivered sales were ₦762,000 in March and ₦362,000 in January.",
        "matters": "Three months is too short to call it a trend, but it is worth tracking."
      },
      {
        "figure": "₦568K",
        "title": "Lagos brings in the most",
        "detail": "Lagos also had 7 delivered orders, more than any other city.",
        "matters": "It is the city where service problems would cost the most."
      }
    ],
    "questions": [
      [
        "Which rider completed the most deliveries?",
        "Musa, with 5."
      ],
      [
        "How much money did we actually make?",
        "₦1,338,000 from 15 delivered orders."
      ],
      [
        "Which city brings the most money?",
        "Lagos, with ₦568,000."
      ],
      [
        "Was March better than January?",
        "Yes, ₦762,000 against ₦362,000."
      ]
    ],
    "recommendations": [
      {
        "action": "Confirm large orders before dispatch",
        "because": "One cancelled order made up most of the loss.",
        "track": "Value of cancelled orders each month."
      },
      {
        "action": "Record why orders are cancelled or returned",
        "because": "The table shows what was lost, but not why.",
        "track": "Share of lost orders with a reason."
      }
    ],
    "checks": [
      "Money made plus money lost equals the total of all 20 orders: ₦1,695,000.",
      "Delivered orders by month (4, 5 and 6) add up to 15."
    ],
    "limits": [
      "Only 20 simulated orders, so the patterns are for practice and not business conclusions.",
      "The data has no reason for cancellations and no delivery times."
    ],
    "learned": [
      "Decide which orders count before adding anything up.",
      "GROUP BY answers “per rider” and “per city” questions.",
      "Brackets matter when AND and OR are used together."
    ]
  },
  {
    "slug": "citymart-sql",
    "title": "CityMart in SQL: sales analysis across three tables",
    "short": "CityMart in SQL",
    "category": "SQL, multi-table analysis",
    "finding": "SQL matches the dashboard to the naira",
    "summary": "The CityMart analysis rebuilt in SQL. I’m learning JOIN and HAVING with this project, and checking every total against my Google Sheets dashboard.",
    "tools": [
      "SQL",
      "SQLite",
      "JOIN",
      "HAVING",
      "CASE"
    ],
    "period": "1 July to 14 December 2026",
    "periodNote": "Totals include three rows dated February and March (₦12,270, 0.2% of revenue).",
    "source": "Fictional company, simulated data.",
    "builtIn": "SQL",
    "brief": {
      "problem": "Sales, products and stores sit in three separate tables, so no single table says what was sold, where, or what it earned.",
      "discovery": "Only two categories keep less than 20% as profit: Fresh Produce at 8.6% and Dairy & Frozen at 17.9%.",
      "value": "The same answers reached two ways. SQL and the spreadsheet agree on ₦5.11M revenue and a 25.2% margin, which is a useful check on both."
    },
    "evidence": {
      "dashboard": "Join the tables, run through the questions and move the HAVING line.",
      "shots": ""
    },
    "cover": "",
    "coverSize": [
      1,
      1
    ],
    "coverAlt": "",
    "shots": [],
    "facts": [
      [
        "Sales lines",
        "990"
      ],
      [
        "Tables joined",
        "3"
      ],
      [
        "Revenue",
        "₦5.11M"
      ],
      [
        "Margin",
        "25.2%"
      ]
    ],
    "overview": [
      "I had already analysed CityMart in Google Sheets. Here the same data is loaded into a database as three tables and questioned with SQL.",
      "It is a learning project: JOIN, HAVING and CASE are new to me."
    ],
    "problem": [
      "The sales table holds IDs, quantities and discounts. Prices, costs and product names live in the products table, and store names in the stores table. The tables have to be joined before any money can be worked out."
    ],
    "objectives": [
      "Join sales to products and stores.",
      "Match the revenue, profit and margin on the dashboard.",
      "Compare stores, products, categories, months, days and payment methods."
    ],
    "dataset": [
      "Three tables from the CityMart workbook: 990 sales lines, 42 products and 5 stores. The company and its sales are simulated."
    ],
    "columns": [
      [
        "sales",
        "Receipt, line, date, store ID, product ID, quantity, discount, payment method and customer type"
      ],
      [
        "products",
        "Product ID, name, category, unit cost, unit price and supplier"
      ],
      [
        "stores",
        "Store ID, name, area, manager, opening date and size"
      ]
    ],
    "preparation": [
      "Loaded the three tables into SQLite.",
      "Merged the different payment labels inside the query with CASE.",
      "Left December out of the monthly trend because it stops on the 14th."
    ],
    "method": [
      {
        "step": "Join",
        "detail": "Match product and store IDs across the tables."
      },
      {
        "step": "Calculate",
        "detail": "Work out revenue and profit for each sales line."
      },
      {
        "step": "Group",
        "detail": "Total by store, product, category or month."
      },
      {
        "step": "Filter",
        "detail": "Use WHERE for rows and HAVING for groups."
      },
      {
        "step": "Check",
        "detail": "Compare the totals with the dashboard."
      }
    ],
    "techniques": [
      [
        "JOIN",
        "Brought prices, costs and store names onto each sale",
        "JOIN products p ON p.product_id = s.product_id"
      ],
      [
        "HAVING",
        "Kept only the groups that met a condition",
        "HAVING margin_pct < 20"
      ],
      [
        "CASE",
        "Merged labels and marked weekends",
        "CASE WHEN s.payment_method LIKE '%Transfer' THEN 'Bank Transfer' ... END"
      ],
      [
        "strftime",
        "Took the month and weekday from each date",
        "strftime('%m', s.sale_date)"
      ]
    ],
    "measures": [
      [
        "Revenue",
        "Quantity × unit price × (1 − discount)",
        "₦5,112,790",
        "Money taken after discounts."
      ],
      [
        "Profit",
        "Revenue − quantity × unit cost",
        "₦1,287,790",
        "What is left after the cost of the goods."
      ],
      [
        "Margin",
        "Profit ÷ revenue",
        "25.2%",
        "About 25 kobo kept from every naira."
      ]
    ],
    "findings": [
      {
        "figure": "32%",
        "title": "Ikeja leads the stores",
        "detail": "Ikeja made ₦1,635,060. Only Ikeja and Lekki passed ₦1 million.",
        "matters": "Stock or staffing problems there would cost the most."
      },
      {
        "figure": "8.6%",
        "title": "Fresh Produce keeps very little",
        "detail": "It is one of two categories under a 20% margin, with Dairy & Frozen at 17.9%.",
        "matters": "Its prices and costs are the first to review."
      },
      {
        "figure": "44%",
        "title": "Weekends carry the business",
        "detail": "Saturday and Sunday brought in ₦2,260,793.",
        "matters": "Two days in seven need more stock and staff."
      },
      {
        "figure": "₦1.02M",
        "title": "November was the best full month",
        "detail": "September was the lowest at ₦720,950.",
        "matters": "Five months is too short to call it a season."
      }
    ],
    "questions": [
      [
        "Which store makes the most?",
        "Ikeja, with ₦1,635,060."
      ],
      [
        "Which product brings in the most profit?",
        "Household Product 6, with ₦145,540."
      ],
      [
        "Which categories are below a 20% margin?",
        "Fresh Produce and Dairy & Frozen."
      ],
      [
        "Do the SQL totals match the dashboard?",
        "Yes: ₦5,112,790 revenue and ₦1,287,790 profit."
      ]
    ],
    "recommendations": [
      {
        "action": "Review Fresh Produce pricing and costs",
        "because": "It has the lowest margin of the six categories.",
        "track": "Category margin each month."
      },
      {
        "action": "Plan stock and staff around weekends",
        "because": "They bring in 44% of revenue.",
        "track": "Weekend sales and stock-outs."
      }
    ],
    "checks": [
      "Revenue, profit and margin match the Google Sheets dashboard.",
      "All 990 sales lines find a product and a store."
    ],
    "limits": [
      "The data is simulated, so the findings are practice and not business advice.",
      "Five full months cannot show a yearly pattern."
    ],
    "learned": [
      "JOIN matches rows from different tables on a shared ID.",
      "WHERE filters rows before grouping; HAVING filters after.",
      "Two methods giving the same total is a good sign the logic is right."
    ]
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
