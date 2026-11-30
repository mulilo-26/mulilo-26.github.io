import { createBrowserRouter, RouterProvider } from 'react-router'
import { appRouteTree } from './routes'

const router = createBrowserRouter(appRouteTree)

export default function App() {
  return <RouterProvider router={router} />
}
