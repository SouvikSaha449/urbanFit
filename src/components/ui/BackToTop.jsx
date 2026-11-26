'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)
  const pathname = usePathname()

  const isPDP = pathname.startsWith('/product/')

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!visible) return null

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const positionClass = isPDP
    ? 'bottom-20 md:bottom-24 lg:bottom-8'
    : 'bottom-20 sm:bottom-8'

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`fixed right-4 sm:right-8 z-[800] flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#1c1713]/90 text-white shadow-xl backdrop-blur-xs transition hover:bg-[#b0875a] active:scale-95 animate-in fade-in zoom-in-90 duration-200 cursor-pointer border border-[#d9cdc4]/30 ${positionClass}`}
    >
      <i className="fa-solid fa-arrow-up text-xs sm:text-sm" />
    </button>
  )
}
