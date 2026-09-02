import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import RouteLoader from './components/ui/RouteLoader'
import ErrorBoundary from './components/ui/ErrorBoundary'
import OfflineBanner from './components/ui/OfflineBanner'
import './App.css'

// Dynamic Route-Level Code Splitting
const HomePage = lazy(() => import('./pages/HomePage'))
const CatalogPage = lazy(() => import('./pages/CatalogPage'))
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'))
const CartPage = lazy(() => import('./pages/CartPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const WishlistPage = lazy(() => import('./pages/WishlistPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const AuthPage = lazy(() => import('./pages/AuthPage'))
const TrackOrderPage = lazy(() => import('./pages/TrackOrderPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const FAQPage = lazy(() => import('./pages/FAQPage'))
const ReturnsPage = lazy(() => import('./pages/ReturnsPage'))
const LegalPage = lazy(() => import('./pages/LegalPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function withSuspense(Component) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<RouteLoader />}>
        <Component />
      </Suspense>
    </ErrorBoundary>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: withSuspense(HomePage),
  },
  {
    path: '/products',
    element: withSuspense(CatalogPage),
  },
  {
    path: '/product/:id',
    element: withSuspense(ProductDetailPage),
  },
  {
    path: '/cart',
    element: withSuspense(CartPage),
  },
  {
    path: '/checkout',
    element: withSuspense(CheckoutPage),
  },
  {
    path: '/wishlist',
    element: withSuspense(WishlistPage),
  },
  {
    path: '/profile',
    element: withSuspense(ProfilePage),
  },
  {
    path: '/login',
    element: withSuspense(AuthPage),
  },
  {
    path: '/signup',
    element: withSuspense(AuthPage),
  },
  {
    path: '/orders',
    element: withSuspense(ProfilePage),
  },
  {
    path: '/track-order',
    element: withSuspense(TrackOrderPage),
  },
  {
    path: '/about',
    element: withSuspense(AboutPage),
  },
  {
    path: '/contact',
    element: withSuspense(ContactPage),
  },
  {
    path: '/faq',
    element: withSuspense(FAQPage),
  },
  {
    path: '/help',
    element: withSuspense(FAQPage),
  },
  {
    path: '/returns',
    element: withSuspense(ReturnsPage),
  },
  {
    path: '/privacy',
    element: withSuspense(LegalPage),
  },
  {
    path: '/terms',
    element: withSuspense(LegalPage),
  },
  {
    path: '/legal',
    element: withSuspense(LegalPage),
  },
  {
    path: '*',
    element: withSuspense(NotFoundPage),
  },
])

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <OfflineBanner />
    </>
  )
}

export default App
