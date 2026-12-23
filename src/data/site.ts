/** Edit this file to change contact details, skills and education. */
export const SITE = {
  name: 'Benjamin Ossai',
  title: 'Aspiring Data Analyst',
  tagline: 'Turning data into meaningful insights and better business decisions.',
  email: 'ossaibenjaminossai@yahoo.com',
  linkedin: 'https://www.linkedin.com/in/benjaminossai',
  github: 'https://github.com/Benjaminossai',
  cv: `${import.meta.env.BASE_URL}Benjamin_Ossai_Data_Analyst_CV.pdf`,
}

export const NAV = [
  ['Projects', '/#projects'], ['Dashboards', '/#dashboards'], ['Ask the data', '/#ask'], ['Skills', '/#skills'], ['About', '/#about'], ['Contact', '/#contact'],
] as const

export const SKILLS = [
  { name: 'Spreadsheet analysis', items: ['Microsoft Excel', 'Google Sheets', 'Pivot tables', 'XLOOKUP and INDEX/MATCH', 'QUERY, FILTER and UNIQUE'], proof: 'Joined sales, product and store tables for 990 sales lines', to: '/projects/citymart' },
  { name: 'Data cleaning', items: ['Standardising labels', 'Spotting date errors', 'Handling partial periods', 'Documenting changes'], proof: 'Merged six payment labels into three methods', to: '/projects/citymart' },
  { name: 'Data visualization', items: ['Bar and line charts', 'KPI scorecards', 'One-page layout'], proof: 'Four scorecards and four charts on one page', to: '/projects/swift-dispatch' },
  { name: 'Business analytics', items: ['Sales and margin analysis', 'Trend comparison', 'Business performance analysis'], proof: 'Found the lowest-margin category in a supermarket chain', to: '/projects/citymart' },
  { name: 'Reporting and dashboards', items: ['KPI reporting', 'Slicers and drop-down filters', 'Written recommendations'], proof: 'Built a weekly view for an operations manager', to: '/projects/swift-dispatch' },
]
export const CERTIFICATE = 'https://coursera.org/verify/TDIULVHK6717'
export const LEARNING = ['SQL', 'Power BI', 'Python']
