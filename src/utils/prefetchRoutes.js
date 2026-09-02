/**
 * prefetchRoutes.js — Route Dynamic Chunk Pre-loader
 *
 * Pre-fetches lazy-loaded page chunks on mouse hover or touch intent,
 * achieving 0ms perceived latency when clicking navigation links or product cards.
 */

const PREFETCH_MAP = {
  '/products': () => import('../pages/CatalogPage'),
  '/cart': () => import('../pages/CartPage'),
  '/checkout': () => import('../pages/CheckoutPage'),
  '/wishlist': () => import('../pages/WishlistPage'),
  '/profile': () => import('../pages/ProfilePage'),
  '/track-order': () => import('../pages/TrackOrderPage'),
  '/about': () => import('../pages/AboutPage'),
  '/contact': () => import('../pages/ContactPage'),
  '/faq': () => import('../pages/FAQPage'),
  '/returns': () => import('../pages/ReturnsPage'),
  '/product': () => import('../pages/ProductDetailPage'),
}

const prefetchedSet = new Set()

export function prefetchRoute(to) {
  if (!to || typeof to !== 'string') return

  // Normalize path (e.g., '/product/3' -> '/product')
  const basePath = to.startsWith('/product/') ? '/product' : to.split('?')[0]

  if (prefetchedSet.has(basePath)) return

  const loader = PREFETCH_MAP[basePath]
  if (loader) {
    prefetchedSet.add(basePath)
    loader().catch(() => {
      // Ignore background prefetch errors (e.g. offline)
    })
  }
}
