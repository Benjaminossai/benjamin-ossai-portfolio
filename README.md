# Benjamin Ossai: data analyst portfolio

Personal portfolio with two case studies on simulated data.

- CityMart Supermarket: retail sales analysis (Google Sheets)
- Swift Dispatch Lagos: delivery operations dashboard (Google Sheets)

Built with React, TypeScript, Vite, Tailwind CSS, Recharts and Lucide. The scroll animation is plain canvas (`src/components/OrderField.tsx`).

## Run it

```bash
npm install
npm run dev       # local development
npm run build     # type check, production build, one HTML file per page
npm run preview   # serve the production build
```

## Deploy

Import the repository in Vercel or Netlify. The settings are already in `vercel.json` and `netlify.toml`, and no environment variables are needed. If you use a custom domain, set `SITE_URL` to it so social previews and the sitemap use the right address.

## Edit it

| To change | Open |
| --- | --- |
| Contact links, skills | `src/data/site.ts` |
| Skill percentages and levels | `TRACKER` and `LEVELS` in `src/data/site.ts` |
| Case study text and CityMart totals | `src/data/projects.ts` |
| About, education | `src/pages/Home.tsx` |
| CV | replace `public/Benjamin_Ossai_Data_Analyst_CV.pdf` |
| Colours and type | the tokens at the top of `src/index.css` |

## Data

- `src/data/deliveries.json` holds the 508 orders from the Swift Dispatch workbook. Columns: month, zone, service, quarter, failed, revenue, on-time (-1 if failed), promised hours, actual hours.
- On-time rate = on-time orders / delivered orders. Failed rate = failed orders / all orders.
- CityMart charts use the totals in the workbook's `Calc_Data` and `Pivot Table 1` tabs.
