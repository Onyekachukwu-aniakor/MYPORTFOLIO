import { useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import { NAV_LINKS, PERSONAL_INFO } from '../../utils/constants'

// Shared shell: the navbar and footer stay in place while the page changes
const Layout = () => {
  const { pathname } = useLocation();

  useEffect(()=>{
    const path = pathname.replace(/\/+$/, '') || '/';
    const page = NAV_LINKS.find((link)=> link.path === path);
    const label = path === '/' ? 'Software Developer' : page?.label ?? 'Page Not Found';
    document.title = `${label} | ${PERSONAL_INFO.name}`;
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-black pb-6">
      <Navbar/>
      <main className="flex-1">
        <Outlet/>
      </main>
      <Footer/>
      {/* New pages open at the top; back/forward returns to the previous position */}
      <ScrollRestoration/>
    </div>
  )
}

export default Layout
