import { Suspense, lazy, useEffect } from 'react'
import ErrorBoundary from './components/ErrorBoundary'
import Layout from './components/Layout'
import { PROJECTS } from './data/projects'
import { usePath, useScrollOnNavigate } from './lib/router'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import CvDialog from './components/CvDialog'

const CaseStudy = lazy(() => import('./pages/CaseStudy')) // charts load only when needed

function Loading() {
  return (
    <div role="status" className="wrap min-h-dvh animate-pulse space-y-5 py-24">
      <span className="sr-only">Loading case study</span>
      <div className="h-12 max-w-xl rounded-lg bg-panel" /><div className="h-6 max-w-md rounded-lg bg-panel" /><div className="h-72 rounded-3xl bg-panel" />
    </div>
  )
}

export default function App() {
  const path = usePath()
  const project = PROJECTS.find(p => path === `/projects/${p.slug}`)
  useScrollOnNavigate(path)
  useEffect(() => {
    document.title = project ? `${project.short} case study | Benjamin Ossai` : path === '/' ? 'Benjamin Ossai | Entry-Level Data Analyst' : 'Page not found | Benjamin Ossai'
  }, [path, project])

  return (
    <Layout path={path}>
      <ErrorBoundary key={path}>
        <Suspense fallback={<Loading />}>
          {project ? <CaseStudy key={project.slug} slug={project.slug} /> : path === '/' ? <Home /> : <NotFound />}
        </Suspense>
      </ErrorBoundary>
      <CvDialog />
    </Layout>
  )
}
