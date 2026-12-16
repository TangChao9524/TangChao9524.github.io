import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Cursor from './components/Cursor'
import InitialLoader from './components/InitialLoader'
import ScrollManager from './components/ScrollManager'
import ScrollProgress from './components/ScrollProgress'
import { ToastProvider } from './context/ToastContext'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import WorkPage from './pages/WorkPage'
import CategoryPage from './pages/CategoryPage'
import ProjectPage from './pages/ProjectPage'
import PageNotFound from './pages/PageNotFound'
import useSiteMotion from './lib/useSiteMotion'

function SiteRoutes() {
  const location = useLocation()
  useSiteMotion(location.pathname)

  return (
    <main className="site-main" key={location.pathname}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/work/:category" element={<CategoryPage />} />
        <Route path="/work/:category/:slug" element={<ProjectPage />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </main>
  )
}

export default function App() {
  const base = import.meta.env.BASE_URL || '/'
  const basename = base === '/' ? undefined : base.replace(/\/$/, '')

  return (
    <BrowserRouter basename={basename}>
      <ToastProvider>
        <InitialLoader />
        <ScrollProgress />
        <Cursor />
        <ScrollManager />
        <Nav />
        <SiteRoutes />
      </ToastProvider>
    </BrowserRouter>
  )
}
