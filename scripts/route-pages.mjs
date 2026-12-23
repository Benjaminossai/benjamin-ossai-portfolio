// Writes one HTML file per page, so every address loads directly, returns the
// right status code, and has its own title and social preview. Runs after the build.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.URL || ''
const origin = host && (host.startsWith('http') ? host : `https://${host}`).replace(/\/$/, '')
const template = readFileSync('dist/index.html', 'utf8')
const PAGES = [
  { path: '/', file: 'index' },
  { path: '/projects/citymart', file: 'projects/citymart', title: 'CityMart Supermarket case study | Benjamin Ossai', text: 'Retail sales analysis of 990 sales lines across five stores, built in Google Sheets. Simulated data.' },
  { path: '/projects/swift-dispatch', file: 'projects/swift-dispatch', title: 'Swift Dispatch Lagos case study | Benjamin Ossai', text: 'Delivery operations dashboard for 508 orders across six Lagos zones, built in Google Sheets. Simulated data.' },
  { path: '/projects/ovira-beverages', file: 'projects/ovira-beverages', title: 'Ovira Beverages case study | Benjamin Ossai', text: 'Interactive Excel dashboard on bottling plant efficiency: OEE, downtime and losses. Simulated data.' },
  { path: '/projects/ledgerfield-microfinance', file: 'projects/ledgerfield-microfinance', title: 'Ledgerfield Microfinance case study | Benjamin Ossai', text: 'Interactive Excel dashboard on loan portfolio risk by branch, sector and borrower. Simulated data.' },
  { path: '/projects/tivola-home', file: 'projects/tivola-home', title: 'Tivola Home case study | Benjamin Ossai', text: 'Interactive Excel dashboard on marketing return and break-even by channel. Simulated data.' },
  { path: '/projects/ashgrove-clinic', file: 'projects/ashgrove-clinic', title: 'Ashgrove Clinic case study | Benjamin Ossai', text: 'Interactive Excel dashboard on 7,500 clinic visits: waiting times by day, hour and department. Simulated data.' },
  { file: '404', title: 'Page not found | Benjamin Ossai', text: 'This page does not exist.' },
]
mkdirSync('dist/projects', { recursive: true })
for (const p of PAGES) {
  let html = template
  if (p.title) {
    html = html.replace(/<title>.*?<\/title>/, `<title>${p.title}</title>`)
      .replace(/(property="og:title" content=")[^"]*/, `$1${p.title}`)
      .replace(/(name="description" content=")[^"]*/, `$1${p.text}`)
      .replace(/(property="og:description" content=")[^"]*/, `$1${p.text}`)
  }
  let head = p.path ? '' : '    <meta name="robots" content="noindex" />\n'
  if (origin) {
    html = html.replace('content="/og.png"', `content="${origin}/og.png"`)
    if (p.path) head += `    <link rel="canonical" href="${origin}${p.path}" />\n    <meta property="og:url" content="${origin}${p.path}" />\n`
  }
  writeFileSync(`dist/${p.file}.html`, html.replace('  </head>', head + '  </head>'))
}
const urls = PAGES.filter(p => p.path)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`)
if (origin) writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(p => `<url><loc>${origin}${p.path}</loc></url>`).join('')}</urlset>\n`)
console.log(`Wrote ${PAGES.length} pages${origin ? ` for ${origin}` : ''}`)
