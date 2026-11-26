'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCart } from "@/contexts/CartContext"
import { useWishlist } from "@/contexts/WishlistContext"
import { useOrders } from "@/contexts/OrdersContext"

const NAV_ITEMS = [
  { label: "Home", icon: "fa-house", to: "/", exact: true },
  { label: "Shop", icon: "fa-shirt", to: "/products" },
  { label: "Wishlist", icon: "fa-heart", to: "/wishlist" },
  { label: "Cart", icon: "fa-bag-shopping", to: "/cart" },
  { label: "Account", icon: "fa-circle-user", to: "/profile" },
]

export default function BottomNav() {
  const pathname = usePathname()
  const { totalItems: cartCount } = useCart()
  const { items: wishlistItems } = useWishlist()
  const { isAuthenticated } = useOrders()

  const wishlistCount = wishlistItems?.length ?? 0

  function getBadge(label) {
    if (label === "Cart") return cartCount
    if (label === "Wishlist") return wishlistCount
    return 0
  }

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-[900] sm:hidden bg-[#1c1713] border-t border-[#2d2521]"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Mobile navigation"
    >
      <div className="flex items-center justify-around h-14">
        {NAV_ITEMS.map(({ label, icon, to, exact }) => {
          const badge = getBadge(label)
          const href = label === "Account" && !isAuthenticated ? "/login" : to
          const isActive = exact ? pathname === href : pathname.startsWith(href)
          return (
            <Link
              key={label}
              href={href}
              className={`flex flex-col items-center justify-center gap-0.5 flex-1 h-full relative transition-colors duration-150 cursor-pointer ${
                isActive ? "text-[#b0875a]" : "text-[#6b5e58] hover:text-[#d9cdc4]"
              }`}
              aria-label={label}
            >
              <div className="relative">
                <i className={`fa-solid ${icon} text-[18px]`} />
                {badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#b0875a] text-[9px] font-extrabold text-white">
                    {badge > 9 ? "9+" : badge}
                  </span>
                )}
              </div>
              <span className="text-[9px] font-bold uppercase tracking-[0.08em]">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
