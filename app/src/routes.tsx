import type { RouteObject } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProjectDetail from './pages/ProjectDetail'
import Resume from './pages/Resume'
import Work from './pages/Work'

/** Child routes rendered inside the shared layout. */
export const appRoutes: RouteObject[] = [
  { index: true, element: <Home /> },
  { path: 'work', element: <Work /> },
  { path: 'work/:slug', element: <ProjectDetail /> },
  { path: 'resume', element: <Resume /> },
  { path: '*', element: <NotFound /> },
]

/** Full route tree, shared by the browser router and the smoke test. */
export const appRouteTree: RouteObject[] = [
  { path: '/', element: <Layout />, children: appRoutes },
]
