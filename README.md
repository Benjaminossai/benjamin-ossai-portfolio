# Benjamin Ossai: data analyst portfolio

Personal portfolio with three case studies. The first two use simulated data, the third uses official data.

- CityMart Supermarket: retail sales analysis (Google Sheets)
- Swift Dispatch Lagos: delivery operations dashboard (Google Sheets)
- Nigeria Food Price Watch: analysis of 42 foods in six zones (Microsoft Excel, NBS data)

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
| Food price workbook | replace `public/files/Nigeria_Food_Price_Dashboard.xlsx` |
| CV | replace `public/Benjamin_Ossai_Data_Analyst_CV.pdf` |
| Colours and type | the tokens at the top of `src/index.css` |

## Data

- `src/data/deliveries.json` holds the 508 orders from the Swift Dispatch workbook. Columns: month, zone, service, quarter, failed, revenue, on-time (-1 if failed), promised hours, actual hours.
- `src/data/foods.json` holds the food prices from the NBS Selected Food Price Watch, December 2025 to May 2026. The columns are described in `src/lib/foods.ts`.
- On-time rate = on-time orders / delivered orders. Failed rate = failed orders / all orders.
- CityMart charts use the totals in the workbook's `Calc_Data` and `Pivot Table 1` tabs.
