import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import TopBar from '../TopBar/TopBar'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import './Layout.css'

function Layout() {
  const { pathname } = useLocation()

  // scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <TopBar />
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
