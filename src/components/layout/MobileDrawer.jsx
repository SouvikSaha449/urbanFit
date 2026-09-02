import { Link } from 'react-router-dom'
import { useScrollLock } from '../../utils/scrollLock'
import { useCurrency } from '../../contexts/CurrencyContext'
import { useOrders } from '../../contexts/OrdersContext'

export default function MobileDrawer({ isOpen, onClose }) {
  useScrollLock(isOpen)
  const { currencyCode, setCurrencyCode, currencies } = useCurrency()
  const { isAuthenticated, profile, logout } = useOrders()
  const shopLinks = [
    { label: 'NEW IN', href: '/products' },
    { label: 'WOMEN', href: '/products?group=women' },
    { label: 'MEN', href: '/products?group=men' },
    { label: 'SHOP ALL', href: '/products' },
    { label: 'SALE', href: '/products?discount=true' }
  ]

  const serviceLinks = [
    { label: 'Track Order', href: '/track-order', icon: 'fa-truck-fast' },
    { label: '30-Day Returns', href: '/returns', icon: 'fa-rotate-left' },
    { label: 'Help & FAQs', href: '/faq', icon: 'fa-circle-question' },
    { label: 'Our Story', href: '/about', icon: 'fa-feather' },
    { label: 'Contact Us', href: '/contact', icon: 'fa-headset' }
  ]

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/50 z-1001 transition-all duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={onClose}
      />
      <div
        className={`fixed left-0 top-0 z-1002 flex h-screen w-[min(86vw,23rem)] flex-col bg-brand-darker px-5 py-5 shadow-2xl transition-transform duration-300 overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-brand-border pb-4">
          <Link to="/" onClick={onClose} className="flex items-baseline gap-0 no-underline">
            <span className="text-lg font-extrabold uppercase tracking-[0.16em] text-brand-light">URBAN FIT</span>
            <span className="text-lg font-extrabold text-brand-gold">.</span>
          </Link>
          <button
            className="flex h-10 w-10 items-center justify-center rounded text-brand-light transition-colors hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-4"
            onClick={onClose}
            aria-label="Close menu"
          >
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.22em] text-brand-gold">Shop Collections</p>
        <nav className="mt-2 flex flex-col border-b border-brand-border pb-4">
          {shopLinks.map((link) => {
            const isSale = link.label === 'SALE'
            return (
              <Link
                key={link.label}
                to={link.href}
                onClick={onClose}
                className={`rounded py-2.5 font-sans text-sm font-semibold uppercase tracking-[0.16em] no-underline transition-colors focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-4 ${
                  isSale ? 'text-brand-gold' : 'text-brand-muted hover:text-brand-light'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-brand-gold">Customer Care</p>
        <nav className="mt-2 flex flex-col space-y-1 border-b border-brand-border pb-4">
          {serviceLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={onClose}
              className="flex items-center gap-2.5 rounded py-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted hover:text-brand-light transition"
            >
              <i className={`fa-solid ${link.icon} text-brand-gold text-xs w-4`} />
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-4 space-y-4">
          {/* Currency Switcher */}
          <div className="rounded border border-brand-border bg-brand-dark p-2.5">
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-brand-gold mb-1.5">Currency</p>
            <div className="grid grid-cols-3 gap-1.5">
              {currencies.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrencyCode(c.code)}
                  className={`flex items-center justify-center gap-1 rounded py-1.5 text-[11px] font-bold transition cursor-pointer ${
                    currencyCode === c.code
                      ? 'bg-brand-gold text-brand-dark'
                      : 'bg-brand-darker text-brand-muted hover:text-brand-light'
                  }`}
                >
                  <span>{c.flag}</span>
                  <span>{c.code}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 rounded border border-brand-border bg-brand-dark p-3">
            <i className="fa-solid fa-truck-fast text-brand-gold"></i>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-light">Free delivery over ₹999</p>
              <p className="mt-0.5 text-[11px] text-brand-muted">Easy 30-day doorstep returns</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 border-t border-brand-border pt-3">
            {isAuthenticated ? (
              <div className="flex items-center justify-between">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 rounded p-1.5 text-brand-light no-underline transition hover:text-brand-gold"
                  onClick={onClose}
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-gold/20 text-xs font-bold text-brand-gold">
                    {profile?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <div className="text-left">
                    <span className="block text-xs font-bold uppercase tracking-[0.14em] truncate max-w-[120px] text-brand-light">
                      {profile?.name?.split(' ')[0] || 'Account'}
                    </span>
                    <span className="block text-[10px] text-brand-muted">View Profile</span>
                  </div>
                </Link>
                
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    onClose()
                  }}
                  className="flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-red-400 hover:bg-red-500/20 transition cursor-pointer"
                >
                  <i className="fa-solid fa-arrow-right-from-bracket text-xs" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center justify-center gap-2 rounded-full bg-brand-gold py-2.5 px-4 text-brand-dark no-underline font-bold text-xs uppercase tracking-[0.14em] hover:bg-white transition"
                onClick={onClose}
              >
                <i className="fa-regular fa-user"></i>
                <span>Sign In / Join</span>
              </Link>
            )}

            <div className="flex items-center justify-between pt-1">
              <Link
                to="/wishlist"
                className="flex items-center gap-2 rounded p-1 text-brand-muted no-underline transition hover:text-brand-light"
                onClick={onClose}
              >
                <i className="fa-regular fa-heart text-brand-gold"></i>
                <span className="text-xs font-semibold uppercase tracking-[0.14em]">Wishlist</span>
              </Link>
              {isAuthenticated && (
                <Link
                  to="/profile?tab=orders"
                  className="flex items-center gap-2 rounded p-1 text-brand-muted no-underline transition hover:text-brand-light"
                  onClick={onClose}
                >
                  <i className="fa-solid fa-box text-brand-gold text-xs"></i>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em]">Orders</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
