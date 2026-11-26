'use client'

import { CategoryProvider } from '@/contexts/CategoryContext'
import { SearchProvider } from '@/contexts/SearchContext'
import { CartProvider } from '@/contexts/CartContext'
import { WishlistProvider } from '@/contexts/WishlistContext'
import { OrdersProvider } from '@/contexts/OrdersContext'
import { CurrencyProvider } from '@/contexts/CurrencyContext'
import { ToastProvider } from '@/contexts/ToastContext'
import ToastContainer from '@/components/ui/Toast'
import OfflineBanner from '@/components/ui/OfflineBanner'
import FloatingJourneyChecker from '@/components/dev/FloatingJourneyChecker'
import ErrorBoundary from '@/components/ui/ErrorBoundary'

export default function Providers({ children }) {
  return (
    <CurrencyProvider>
      <ToastProvider>
        <OrdersProvider>
          <CategoryProvider>
            <SearchProvider>
              <CartProvider>
                <WishlistProvider>
                  <ErrorBoundary>{children}</ErrorBoundary>
                  <FloatingJourneyChecker />
                  <OfflineBanner />
                  <ToastContainer />
                </WishlistProvider>
              </CartProvider>
            </SearchProvider>
          </CategoryProvider>
        </OrdersProvider>
      </ToastProvider>
    </CurrencyProvider>
  )
}
