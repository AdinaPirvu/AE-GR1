// client/src/router.jsx
import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import Register from './pages/Register'
import Login from './pages/login'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'products',
        element: <ProductsPage />,
      },
      {
        path: '/register',
        element:<Register />
      },
      {
        path: '/login',
        element:<Login />
      }
    ],
  },
])
