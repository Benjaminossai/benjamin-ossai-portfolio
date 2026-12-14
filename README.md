# Benjamin Ossai: Data Analyst Portfolio

React + Vite portfolio with four case studies, two downloadable Excel dashboards, and interactive browser dashboards.
Routing is client-side (React Router), so the SPA rewrite configs for Netlify and Vercel are included.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

Requires Node 18 or newer.

## Deploy to Netlify

1. Push this folder to a GitHub repository.
2. In Netlify choose **Add new site → Import an existing project** and select the repo.
3. Netlify reads `netlify.toml`: build command `npm run build`, publish directory `dist`, and an SPA redirect (`/* → /index.html`). Click **Deploy**.

Alternative (drag and drop): run `npm run build` and drag the `dist` folder into Netlify's deploy area. The redirect is not read from `netlify.toml` this way, so also add a file `dist/_redirects` containing `/* /index.html 200` before uploading, or use the Git method above.

## Deploy to Vercel

1. Push this folder to GitHub.
2. In Vercel choose **Add New → Project**, import the repo. The framework preset is Vite.
3. `vercel.json` sets the build command, output directory `dist`, and an SPA rewrite so direct links like `/projects/...` work. Click **Deploy**.

CLI: `npm i -g vercel && vercel --prod`.

## Project structure

```
index.html            entry HTML
vite.config.js        Vite config
netlify.toml          Netlify build + SPA redirect
vercel.json           Vercel build + SPA rewrite
public/
  Benjamin_Ossai_CV.pdf   CV download (replace with your own)
  downloads/              The three Excel workbooks
  images/                 Dashboard screenshots
src/
  main.jsx, App.jsx, index.css
  components/  Layout, UI (KPI cards, filters, chart frame), Explorers (3 interactive dashboards)
  pages/       Home, ProjectPage, DashboardsPage
  data/        site.js (contact + skills), projects.js (case studies), JSON datasets
```

## Things to update before sharing

- **Your CV**: replace `public/Benjamin_Ossai_CV.pdf` with your full CV (keep the file name, or change `cv` in `src/data/site.js`). The included PDF is a one-page starter built only from the details on this site.
- **Swift Dispatch screenshot**: save a screenshot of your Excel dashboard as `public/images/swift-dashboard.png`. It appears automatically on that project page; the page works without it.
- **GitHub**: create repositories for your work and link them. Contact links are in `src/data/site.js`.
- **Skill levels and text**: edit `src/data/site.js` and `src/data/projects.js`.

## Data and honesty notes

- The Sales and Financial dashboards, the retention analysis and the sales explorer use **simulated data for fictional businesses**. Every page labels this.
- The Swift Dispatch project uses a **practice dataset from a project brief**, labelled as such. Its Excel workbook is included unchanged.
- The interactive dashboards run in the browser and are **not** Excel dashboards. Nothing on the site is live or real-time data.
- The two simulated Excel workbooks use drop-down filters, SUMIFS/COUNTIFS summary tables, native Excel charts and conditional formatting. They do not contain PivotTables or slicers. Before an interview, make sure you can explain every formula, and consider extending them with a PivotTable and slicers of your own.
- The contact form opens the visitor's email app (mailto). It does not send messages from a server.
