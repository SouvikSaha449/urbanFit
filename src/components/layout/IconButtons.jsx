import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { useCurrency } from '../../contexts/CurrencyContext'
import { useOrders } from '../../contexts/OrdersContext'
import { useToast } from '../../contexts/ToastContext'

export default function IconButtons({ onOpenCart }) {
  const location = useLocation()
  const isPDP = location.pathname.startsWith('/product/')
  const { totalItems } = useCart()
  const { items: wishlistItems } = useWishlist()
  const { currency, currencyCode, setCurrencyCode, currencies } = useCurrency()
  const { isAuthenticated, profile, logout } = useOrders()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const [currencyOpen, setCurrencyOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const menuRef = useRef(null)
  const profileRef = useRef(null)

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setCurrencyOpen(false)
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleLogout() {
    logout()
    setProfileOpen(false)
    addToast({
      message: 'You have been signed out.',
      type: 'info',
    })
    navigate('/login')
  }

  return (
    <div className="flex h-12 shrink-0 items-center gap-1.5 sm:gap-2">
      {/* Currency Switcher */}
      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setCurrencyOpen((prev) => !prev)}
          className="flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-dark px-2.5 py-1 text-[11px] font-bold text-brand-light hover:border-brand-gold hover:text-brand-gold transition cursor-pointer"
          aria-label="Select Currency"
        >
          <span>{currency.flag}</span>
          <span className="hidden sm:inline">{currency.code}</span>
          <i className={`fa-solid fa-chevron-down text-[8px] text-brand-muted transition-transform duration-200 ${currencyOpen ? 'rotate-180' : ''}`} />
        </button>

        {currencyOpen && (
          <div className="absolute right-0 top-full mt-2 w-36 overflow-hidden rounded-[16px] border border-[#efe4dc] bg-white p-1.5 shadow-2xl z-[1300] animate-in fade-in zoom-in-95 duration-150 text-left">
            <p className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#8a807a]">
              Currency
            </p>
            {currencies.map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => {
                  setCurrencyCode(c.code)
                  setCurrencyOpen(false)
                }}
                className={`flex w-full items-center justify-between rounded-[10px] px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  currencyCode === c.code
                    ? 'bg-[#1c1713] text-white font-bold'
                    : 'text-[#1c1713] hover:bg-[#fffaf7]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span>{c.flag}</span>
                  <span>{c.code}</span>
                </span>
                <span className="text-[10px] text-[#8a807a] font-mono">{c.symbol}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Wishlist Icon */}
      <Link
        to="/wishlist"
        className="group hidden h-10 w-10 items-center justify-center rounded text-brand-muted transition-colors hover:text-brand-light focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-4 lg:flex relative"
        aria-label="Wishlist"
      >
        <i className="fa-regular fa-heart flex h-5 w-5 items-center justify-center text-[18px] leading-none" />
        {wishlistItems.length > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#b0875a] px-1 text-[9px] font-bold leading-none text-white animate-in zoom-in duration-200">
            {wishlistItems.length}
          </span>
        )}
      </Link>

      {/* Cart Icon: On mobile, only shown on PDP (where bottom nav is hidden); on desktop, always shown */}
      <button
        type="button"
        onClick={onOpenCart}
        className={`group h-10 w-10 items-center justify-center rounded text-brand-muted transition-colors hover:text-brand-light focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-4 cursor-pointer relative ${
          isPDP ? 'flex' : 'hidden lg:flex'
        }`}
        aria-label={`Open shopping bag${totalItems > 0 ? `, ${totalItems} item${totalItems === 1 ? '' : 's'}` : ''}`}
      >
        <i className="fa-solid fa-bag-shopping flex h-5 w-5 items-center justify-center text-[18px] leading-none" />
        {totalItems > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-gold px-1 text-[9px] font-bold leading-none text-white animate-in zoom-in duration-200">
            {totalItems}
          </span>
        )}
      </button>

      {/* Profile Icon & Dropdown */}
      <div className="relative hidden lg:block" ref={profileRef}>
        <button
          type="button"
          onClick={() => setProfileOpen((v) => !v)}
          className="group flex h-10 w-10 items-center justify-center rounded text-brand-muted transition-colors hover:text-brand-light focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-4 cursor-pointer"
          aria-label="Account Menu"
        >
          <i className="fa-regular fa-user flex h-5 w-5 items-center justify-center text-[18px] leading-none" />
        </button>

        {profileOpen && (
          <div className="absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-[20px] border border-[#efe4dc] bg-white p-2 shadow-2xl z-[1300] animate-in fade-in zoom-in-95 duration-150 text-left">
            {isAuthenticated ? (
              <div>
                <div className="border-b border-[#efe4dc] px-3 py-2.5 bg-[#fffaf7] rounded-[14px] mb-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#b0875a]">
                    UrbanFit Member
                  </p>
                  <p className="text-xs font-bold text-[#1c1713] truncate">
                    {profile?.name || 'Member'}
                  </p>
                  <p className="text-[10px] text-[#8a807a] truncate">{profile?.email}</p>
                </div>
                <div className="space-y-0.5 pt-1">
                  <Link
                    to="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 rounded-[10px] px-3 py-2 text-xs font-semibold text-[#1c1713] hover:bg-[#fffaf7] transition"
                  >
                    <i className="fa-regular fa-user text-xs text-[#b0875a] w-4" />
                    <span>My Account &amp; Orders</span>
                  </Link>
                  <Link
                    to="/wishlist"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 rounded-[10px] px-3 py-2 text-xs font-semibold text-[#1c1713] hover:bg-[#fffaf7] transition"
                  >
                    <i className="fa-regular fa-heart text-xs text-[#b0875a] w-4" />
                    <span>Saved Pieces</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-xs font-semibold text-[#b56c51] hover:bg-[#fffaf7] transition cursor-pointer"
                  >
                    <i className="fa-solid fa-arrow-right-from-bracket text-xs text-[#b56c51] w-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-2 space-y-2.5">
                <div>
                  <p className="text-xs font-bold text-[#1c1713]">Welcome to UrbanFit</p>
                  <p className="text-[10px] text-[#8a807a]">Sign in for member benefits &amp; orders</p>
                </div>
                <Link
                  to="/login"
                  onClick={() => setProfileOpen(false)}
                  className="block w-full rounded-full bg-[#1c1713] py-2 text-center text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setProfileOpen(false)}
                  className="block w-full rounded-full border border-[#1c1713] py-2 text-center text-xs font-bold uppercase tracking-[0.14em] text-[#1c1713] hover:bg-[#fffaf7] transition"
                >
                  Create Account
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
