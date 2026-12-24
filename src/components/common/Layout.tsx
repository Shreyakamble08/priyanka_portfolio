import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { IntroLoader } from './IntroLoader'
import { StreamLine } from '../motion/StreamLine'

/** Wraps every page: skip link, header, light stream, page content (<Outlet/>), footer. */
export function Layout() {
  const { pathname, hash } = useLocation()
  const isHome = pathname === '/'

  // New route => start at the top (unless the URL has a #anchor, then jump to it)
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      {isHome && <IntroLoader />}
      <StreamLine key={pathname} />
      <Navbar />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  )
}
