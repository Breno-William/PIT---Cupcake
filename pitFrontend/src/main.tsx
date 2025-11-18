import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider} from 'react-router-dom'
import CupcakeList from './pages/cupcakeList.tsx'


const router = createBrowserRouter([
  {
    path: "/home",
    element: <App />
  },
  {
    path: "/list",
    element: <CupcakeList/>
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
