// client/src/App.jsx
import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import Navbar from "./components/Navbar"
import useCheckToken from './hooks/useCheckToken'
import { useSelector } from 'react-redux';

export default function App() {
  useCheckToken();

  const checkTokenLoading = useSelector(state => state.user.checkTokenLoading)

  if (checkTokenLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <Toaster />
      <Outlet />
    </>
  )
}

