import { Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import ProjectPage from './pages/ProjectPage.jsx'
import DashboardsPage from './pages/DashboardsPage.jsx'

function NotFound() {
  return (
    <main className="wrap" style={{ padding: '90px 20px' }}>
      <h1>Page not found</h1>
      <p className="muted" style={{ margin: '12px 0 20px' }}>That page does not exist.</p>
      <Link className="btn primary" to="/">Back to home</Link>
    </main>
  )
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="/dashboards" element={<DashboardsPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
