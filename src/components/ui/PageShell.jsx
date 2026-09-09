import { useLocation } from 'react-router-dom'
import Header from '../layout/Header'
import Footer from '../layout/Footer'
import BottomNav from '../layout/BottomNav'
import BackToTop from './BackToTop'
import CookieBanner from './CookieBanner'

// Wraps every page: sticky header + scrollable main content + footer + cookie consent.
export default function PageShell({ children, maxWidth = 'max-w-7xl', py = 'py-8 md:py-12', hideBottomNav }) {
  const location = useLocation()
  const isPDP = location.pathname.startsWith('/product/')
  const showBottomNav = hideBottomNav !== undefined ? !hideBottomNav : !isPDP

  return (
    <div className="min-h-screen flex flex-col w-full max-w-full overflow-x-hidden">
      <Header />
      <main className={`mx-auto w-full ${maxWidth} px-4 sm:px-6 lg:px-8 ${py} flex-1 min-w-0 max-w-full ${showBottomNav ? 'pb-20 sm:pb-0' : 'pb-24 sm:pb-0'}`}>
        {children}
      </main>
      <Footer />
      <CookieBanner />
      {/* Floating Back to Top Button */}
      <BackToTop />
      {/* Mobile bottom navigation — hidden on conversion pages (PDP) and sm+ screens */}
      {showBottomNav && <BottomNav />}
    </div>
  )
}
