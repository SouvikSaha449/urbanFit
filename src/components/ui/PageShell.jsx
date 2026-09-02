import Header from '../layout/Header'
import Footer from '../layout/Footer'
import CookieBanner from './CookieBanner'

// Wraps every page: sticky header + scrollable main content + footer + cookie consent.
export default function PageShell({ children, maxWidth = 'max-w-7xl', py = 'py-8 md:py-12' }) {
  return (
    <div className="min-h-screen flex flex-col w-full max-w-full overflow-x-hidden">
      <Header />
      <main className={`mx-auto w-full ${maxWidth} px-4 sm:px-6 lg:px-8 ${py} flex-1 min-w-0 max-w-full`}>
        {children}
      </main>
      <Footer />
      <CookieBanner />
    </div>
  )
}
