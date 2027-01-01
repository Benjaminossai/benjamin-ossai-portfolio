// Writes one HTML file per page, so every address loads directly, returns the
// right status code, and has its own title and social preview. Runs after the build.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'

const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.URL || ''
const origin = host && (host.startsWith('http') ? host : `https://${host}`).replace(/\/$/, '')
const template = readFileSync('dist/index.html', 'utf8')
const PAGES = [
  { path: '/', file: 'index' },
  { path: '/projects/citymart', file: 'projects/citymart', title: 'CityMart Supermarket case study | Benjamin Ossai', text: 'Retail sales analysis of 990 sales lines across five stores, built in Google Sheets. Simulated data.' },
  { path: '/projects/swift-dispatch', file: 'projects/swift-dispatch', title: 'Swift Dispatch Lagos case study | Benjamin Ossai', text: 'Delivery operations dashboard for 508 orders across six Lagos zones, built in Google Sheets. Simulated data.' },
  { path: '/projects/food-prices', file: 'projects/food-prices', title: 'Nigeria Food Price Watch case study | Benjamin Ossai', text: 'Price analysis of 42 foods across six Nigerian zones, December 2025 to May 2026, built in Microsoft Excel from official NBS data.' },
  { path: '/projects/sql-practice', file: 'projects/sql-practice', title: 'Delivery SQL Analysis case study | Benjamin Ossai', text: 'Beginner SQL practice project answering questions about delivery orders. Simulated data.' },
  { path: '/projects/citymart-sql', file: 'projects/citymart-sql', title: 'CityMart in SQL case study | Benjamin Ossai', text: 'CityMart sales analysed in SQL across three joined tables. Simulated data.' },
  { file: '404', title: 'Page not found | Benjamin Ossai', text: 'This page does not exist.' },
]
// The main font loads early, so headings never change shape after they appear.
const font = readdirSync('dist/assets').find(f => /^schibsted-grotesk-latin-wght.*\.woff2$/.test(f))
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
  if (font) head += `    <link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${font}" />\n`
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
