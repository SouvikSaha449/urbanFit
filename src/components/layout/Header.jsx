import { useState } from 'react'
import { Link } from 'react-router-dom'
import PromoBar from './PromoBar'
import MobileDrawer from './MobileDrawer'
import NavLinks from './NavLinks'
import SearchComponent from './SearchComponent'
import IconButtons from './IconButtons'
import CartDrawer from './CartDrawer'

export default function Header() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-1000 border-b border-brand-brown bg-brand-dark font-sans shadow-[0_4px_20px_rgba(20,16,13,0.12)] w-full max-w-full">
        <PromoBar />

        <nav className="flex h-16 items-center bg-brand-dark lg:h-20 w-full min-w-0">
          <div className="relative mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-3 sm:px-5 lg:hidden min-w-0">
            <div className="flex items-center justify-start gap-1">
              <button
                className="rounded p-1.5 sm:p-2 text-brand-light transition-colors hover:text-brand-gold focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-4 cursor-pointer"
                onClick={() => setIsDrawerOpen(true)}
                aria-label="Open menu"
              >
                <i className="fa-solid fa-bars text-lg"></i>
              </button>
              <button
                className={`rounded p-1.5 sm:p-2 transition-colors cursor-pointer ${
                  isSearchOpen ? 'text-brand-gold' : 'text-brand-light hover:text-brand-gold'
                }`}
                onClick={() => setIsSearchOpen((v) => !v)}
                aria-label={isSearchOpen ? 'Close search' : 'Open search'}
              >
                <i className={`fa-solid ${isSearchOpen ? 'fa-xmark' : 'fa-magnifying-glass'} text-base`} />
              </button>
            </div>
            <div className="absolute left-1/2 -translate-x-1/2">
              <Link to="/" className="flex items-baseline gap-0 no-underline">
                <span className="font-sans text-[17px] sm:text-[19px] font-extrabold tracking-[0.12em] text-brand-light uppercase">URBAN FIT</span>
                <span className="font-sans text-[18px] sm:text-[20px] font-extrabold text-brand-gold">.</span>
              </Link>
            </div>
            <div className="flex items-center justify-end">
              <IconButtons onOpenCart={() => setIsCartOpen(true)} />
            </div>
          </div>

          <div className="mx-auto hidden h-full w-full max-w-[1440px] items-center justify-between px-4 lg:px-6 xl:px-10 lg:flex gap-2 xl:gap-4">
            <div className="flex items-center h-full shrink-0">
              <Link to="/" className="flex items-baseline gap-0 no-underline shrink-0">
                <span className="font-sans text-[18px] xl:text-[19px] font-extrabold tracking-[0.12em] text-brand-light uppercase">URBAN FIT</span>
                <span className="font-sans text-[19px] xl:text-[20px] font-extrabold text-brand-gold">.</span>
              </Link>
              <NavLinks />
            </div>
            <div className="flex h-10 min-w-0 flex-1 items-center max-w-[180px] lg:max-w-xs xl:max-w-md mx-2 xl:mx-4">
              <SearchComponent />
            </div>
            <div className="flex h-10 shrink-0 items-center justify-end">
              <IconButtons onOpenCart={() => setIsCartOpen(true)} />
            </div>
          </div>
        </nav>

        {/* Mobile Expandable Search Bar */}
        {isSearchOpen && (
          <div className="border-t border-brand-brown bg-brand-dark px-3 sm:px-4 py-2 lg:hidden w-full min-w-0 animate-in slide-in-from-top-2 duration-150">
            <SearchComponent autoFocus onClose={() => setIsSearchOpen(false)} />
          </div>
        )}

        <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}
