import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const STORAGE_KEY = 'urbanfit_cookie_consent'

export default function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) {
      // Small delay on first load
      const timer = setTimeout(() => setShow(true), 1200)
      return () => clearTimeout(timer)
    }
  }, [])

  function handleAccept() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics: true, marketing: true, timestamp: Date.now() }))
    setShow(false)
  }

  function handleDecline() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics: false, marketing: false, timestamp: Date.now() }))
    setShow(false)
  }

  if (!show) return null

  return (
    <aside
      role="region"
      aria-label="Cookie & Privacy Consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-[1500] rounded-[20px] border border-[#efe4dc] bg-white/95 backdrop-blur-md p-4 sm:p-5 shadow-2xl animate-in slide-in-from-bottom-6 duration-300"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f7eee7] text-[#b0875a] shrink-0 mt-0.5">
          <i className="fa-solid fa-cookie-bite text-sm" />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#1c1713]">
            Your Privacy Preferences
          </h4>
          <p className="mt-1 text-[11px] leading-relaxed text-[#5d534f]">
            We use cookies to personalize your shopping lookbook, remember your bag, and analyze performance in compliance with DPDPA &amp; GDPR.{' '}
            <Link to="/privacy" className="text-[#b0875a] underline underline-offset-2">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2 pt-2 border-t border-[#efe4dc]">
        <button
          type="button"
          onClick={handleDecline}
          className="rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8a807a] hover:text-[#1c1713] transition cursor-pointer"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="rounded-full bg-[#1c1713] px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#b0875a] transition cursor-pointer shadow-xs"
        >
          Accept All
        </button>
      </div>
    </aside>
  )
}
