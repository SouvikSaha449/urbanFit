import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './index.css'
import App from './App.jsx'
import { CategoryProvider } from './contexts/CategoryContext.jsx'
import { SearchProvider } from './contexts/SearchContext.jsx'
import { CartProvider } from './contexts/CartContext.jsx'
import { WishlistProvider } from './contexts/WishlistContext.jsx'
import { OrdersProvider } from './contexts/OrdersContext.jsx'
import { CurrencyProvider } from './contexts/CurrencyContext.jsx'
import { ToastProvider } from './contexts/ToastContext.jsx'
import ToastContainer from './components/ui/Toast.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CurrencyProvider>
      <ToastProvider>
        <OrdersProvider>
          <CategoryProvider>
            <SearchProvider>
              <CartProvider>
                <WishlistProvider>
                  <App />
                  <ToastContainer />
                </WishlistProvider>
              </CartProvider>
            </SearchProvider>
          </CategoryProvider>
        </OrdersProvider>
      </ToastProvider>
    </CurrencyProvider>
  </StrictMode>,
)
