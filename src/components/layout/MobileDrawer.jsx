import { Link } from 'react-router-dom'
import { useScrollLock } from '../../utils/scrollLock'

export default function MobileDrawer({ isOpen, onClose }) {
  useScrollLock(isOpen)

  const shopLinks = [
    { label: 'NEW IN', href: '/products', badge: 'New', badgeColor: 'bg-[#b0875a] text-white' },
    { label: 'WOMEN', href: '/products?group=women' },
    { label: 'MEN', href: '/products?group=men' },
    { label: 'SHOP ALL', href: '/products' },
    { label: 'SALE & OFFERS', href: '/products?discount=true', badge: 'Up to 50% Off', badgeColor: 'bg-[#c0392b] text-white' }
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
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs z-1001 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out Drawer Surface */}
      <div
        className={`fixed left-0 top-0 z-1002 flex h-screen w-[min(84vw,22rem)] flex-col bg-[#14100d] border-r border-[#2d2521] px-5 py-5 shadow-2xl transition-transform duration-300 ease-out overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2d2521] pb-4 shrink-0">
          <Link to="/" onClick={onClose} className="flex items-baseline gap-0 no-underline">
            <span className="text-lg font-extrabold uppercase tracking-[0.16em] text-[#faf6f2]">URBAN FIT</span>
            <span className="text-lg font-extrabold text-[#b0875a]">.</span>
          </Link>
          <button
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#9c8e85] transition hover:text-white hover:bg-white/10 cursor-pointer"
            onClick={onClose}
            aria-label="Close menu"
          >
            <i className="fa-solid fa-xmark text-lg" />
          </button>
        </div>

        {/* Shop Collections Section */}
        <div className="mt-5 shrink-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">
            Shop Collections
          </p>
          <nav className="mt-2 flex flex-col divide-y divide-[#2d2521]/60">
            {shopLinks.map((link) => {
              const isSale = link.label.startsWith('SALE')
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={onClose}
                  className="flex items-center justify-between py-3.5 no-underline transition-colors group cursor-pointer"
                >
                  <span
                    className={`font-sans text-sm font-bold uppercase tracking-[0.14em] transition-colors ${
                      isSale ? 'text-[#e57373] group-hover:text-white' : 'text-[#d9cdc4] group-hover:text-[#b0875a]'
                    }`}
                  >
                    {link.label}
                  </span>
                  <div className="flex items-center gap-2">
                    {link.badge && (
                      <span className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.08em] ${link.badgeColor}`}>
                        {link.badge}
                      </span>
                    )}
                    <i className="fa-solid fa-chevron-right text-[10px] text-[#6b5e58] group-hover:text-[#b0875a] transition-colors" />
                  </div>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Customer Care Section */}
        <div className="mt-6 pt-5 border-t border-[#2d2521] shrink-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">
            Customer Care &amp; Services
          </p>
          <nav className="mt-2.5 flex flex-col space-y-1">
            {serviceLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={onClose}
                className="flex items-center justify-between rounded-lg px-2.5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#9c8e85] hover:text-white hover:bg-white/5 transition group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <i className={`fa-solid ${link.icon} text-[#b0875a] text-xs w-4 text-center`} />
                  <span>{link.label}</span>
                </div>
                <i className="fa-solid fa-arrow-right text-[10px] text-[#4d4039] group-hover:text-white transition-colors" />
              </Link>
            ))}
          </nav>
        </div>

        {/* Value Proposition Footer Strip */}
        <div className="mt-auto pt-6 pb-2 shrink-0">
          <div className="flex items-center gap-3 rounded-[14px] border border-[#2d2521] bg-[#1c1713] p-3.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#b0875a]/15 text-[#b0875a]">
              <i className="fa-solid fa-truck-fast text-xs" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#faf6f2]">
                Free Delivery over ₹999
              </p>
              <p className="text-[10px] text-[#9c8e85] mt-0.5">
                Easy 30-day doorstep exchange &amp; returns
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
