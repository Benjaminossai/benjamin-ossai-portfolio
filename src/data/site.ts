/** Edit this file to change contact details, skills and education. */
export const SITE = {
  name: 'Benjamin Ossai',
  title: 'Entry-Level Data Analyst',
  tagline: 'Turning data into meaningful insights and better business decisions.',
  email: 'ossaibenjaminossai@yahoo.com',
  linkedin: 'https://www.linkedin.com/in/benjaminossai',
  github: 'https://github.com/Benjaminossai',
}

export const NAV = [
  ['Projects', '/#projects'], ['SQL', '/projects/citymart-sql'], ['Ask the data', '/#ask'], ['Skills', '/#skills'], ['About', '/#about'], ['Contact', '/#contact'],
] as const

export const SKILLS = [
  { name: 'Spreadsheet analysis', items: ['Microsoft Excel', 'Google Sheets', 'pivot tables', 'XLOOKUP and INDEX/MATCH', 'QUERY, FILTER and UNIQUE'], proof: 'Joined sales, product and store tables for 990 sales lines', to: '/projects/citymart' },
  { name: 'Data cleaning', items: ['Standardizing labels', 'flagging out-of-period dates', 'handling partial periods', 'documenting changes'], proof: 'Merged six payment labels into three methods', to: '/projects/citymart' },
  { name: 'Data visualization', items: ['Bar and line charts', 'KPI scorecards', 'one‑page layout'], proof: 'Built an interactive dashboard of official food prices', to: '/projects/food-prices' },
  { name: 'Business analytics', items: ['Sales and margin analysis', 'trend comparison', 'business performance analysis'], proof: 'Showed that equal sales can hide very different margins', to: '/projects/citymart' },
  { name: 'Reporting and dashboards', items: ['KPI reporting', 'slicers and drop-down filters', 'written recommendations'], proof: 'Built a one-page dashboard for weekly delivery reviews', to: '/projects/swift-dispatch' },
  { name: 'SQL querying (beginner)', items: ['SELECT and WHERE', 'GROUP BY', 'COUNT, SUM and AVG', 'learning JOIN and HAVING'], proof: 'Matched dashboard totals by joining three CityMart tables', to: '/projects/citymart-sql' },
]
export const CERTIFICATE = 'https://coursera.org/verify/TDIULVHK6717'

/**
 * Skills tracker ("My learning journey").
 * To update a skill, change its percent (0 to 100). The bar, the figure and the
 * level all follow. The level names match the CV, so change both together.
 */
export const LEVELS = [
  { name: 'Developing', from: 0 },
  { name: 'Proficient', from: 40 },
  { name: 'Strong', from: 80 },
]
export const levelOf = (percent: number) => LEVELS.filter(l => percent >= l.from).pop()!.name

export type SkillIcon = 'sheet' | 'table' | 'database' | 'chart' | 'code'
export interface TrackedSkill { name: string; percent: number; icon: SkillIcon }

export const TRACKER: { title: string; intro: string; note: string; groups: { name: string; skills: TrackedSkill[] }[] } = {
  title: 'My learning journey',
  intro: 'I’m continuously developing my analytical skills and expanding my technical toolkit. SQL is at beginner level, with hands-on query practice. Power BI and Python are future learning.',
  note: 'Percentages are my own estimate of my progress.',
  groups: [
    { name: 'Spreadsheet and data analysis', skills: [
      { name: 'Microsoft Excel', percent: 90, icon: 'sheet' },
      { name: 'Google Sheets', percent: 80, icon: 'table' },
    ] },
    { name: 'Data querying', skills: [{ name: 'SQL', percent: 35, icon: 'database' }] },
    { name: 'Data visualization', skills: [{ name: 'Power BI', percent: 15, icon: 'chart' }] },
    { name: 'Programming and analytics', skills: [{ name: 'Python', percent: 10, icon: 'code' }] },
  ],
}
