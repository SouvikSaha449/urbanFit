import { useState } from 'react'

export default function PromoBar() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="h-8 bg-brand-gold flex items-center justify-between px-3 sm:px-6 xl:px-12 text-white text-[10px] sm:text-xs font-semibold tracking-wider w-full min-w-0 max-w-full">
      {/* Left badge on wide screens */}
      <div className="hidden xl:flex items-center gap-1.5 opacity-90 shrink-0">
        <i className="fa-solid fa-sparkles text-[10px]" />
        <span>COMPLIMENTARY SHIPPING OVER ₹999</span>
      </div>

      {/* Center message */}
      <div className="flex flex-1 items-center justify-center gap-2 text-center px-2 min-w-0">
        <span className="sm:hidden text-[10.5px] tracking-wider truncate font-semibold">
          20% OFF 1ST ORDER · CODE: <span className="font-extrabold underline underline-offset-2">FIRST20</span>
        </span>
        <span className="hidden sm:inline truncate">
          New season styles live now · Use code <span className="font-extrabold underline tracking-widest">FIRST20</span> for 20% OFF your first order
        </span>
      </div>

      {/* Close button */}
      <button
        className="text-white cursor-pointer w-6 h-6 flex items-center justify-center p-0 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-brand-dark focus-visible:outline-offset-2 rounded bg-transparent border-none shrink-0"
        onClick={() => setIsVisible(false)}
        aria-label="Dismiss promo"
      >
        <i className="fa-solid fa-xmark text-xs" />
      </button>
    </div>
  )
}
