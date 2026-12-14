// Edit this file to update contact details, skills and the learning journey.
export const CONTACT = {
  name: 'Benjamin Ossai',
  email: 'ossaibenjaminossai@yahoo.com',
  linkedin: 'https://www.linkedin.com/in/benjaminossai',
  github: 'https://github.com/Benjaminossai',
  cv: '/Benjamin_Ossai_CV.pdf',
}

// score is out of 5 and drives the bar; tier drives the label.
export const SKILLS = [
  { n: 'Microsoft Excel', tier: 'Advanced / Strong', score: 4, note: 'Formulas (SUMIFS, INDEX/MATCH, RANK), PivotTables, conditional formatting, charts, dashboards and slicers.' },
  { n: 'Google Sheets', tier: 'Strong', score: 4, note: 'Shared reporting sheets, formulas, charts and data validation.' },
  { n: 'Data Cleaning', tier: 'Working proficiency', score: 3, note: 'Duplicates, text dates, inconsistent labels, blanks, and documenting every step.' },
  { n: 'Data Visualization', tier: 'Developing', score: 2, note: 'Choosing the right chart and building clear one-page dashboards; background in graphic design helps.' },
  { n: 'SQL', tier: 'Currently learning', score: 1, note: 'Learning queries, joins and aggregation.' },
  { n: 'Python', tier: 'Currently learning', score: 1, note: 'Learning pandas for analysis and cleaning.' },
  { n: 'Power BI', tier: 'Currently learning', score: 1, note: 'Learning data modelling and dashboards.' },
]

export const JOURNEY = [
  { t: 'Foundation', h: 'Excel and Google Sheets', d: 'Where my strongest work is today: structured data, formulas, summary tables, charts and dashboards.' },
  { t: 'Building', h: 'Cleaning and visualization', d: 'Getting faster and more rigorous at cleaning data and presenting it clearly for decision makers.' },
  { t: 'Learning next', h: 'SQL, Python, Power BI', d: 'Working through each tool and applying it to the same business questions I already answer in Excel.' },
]

export const PROCESS = [
  ['Understand the question', 'Clarify the decision, the audience and what a useful answer looks like.'],
  ['Collect and inspect', 'Check sources, definitions, row counts and obvious problems.'],
  ['Clean and prepare', 'Fix duplicates, types and labels; log every change.'],
  ['Explore and analyse', 'Summarise, compare and test patterns before drawing conclusions.'],
  ['Visualize and report', 'One clear message per chart; KPIs first, detail second.'],
  ['Recommend action', 'Turn findings into specific, prioritised next steps.'],
]
