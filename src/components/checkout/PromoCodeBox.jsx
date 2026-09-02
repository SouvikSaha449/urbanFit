import { useState } from 'react'
import { useCart } from '../../contexts/CartContext'
import { VALID_COUPONS } from '../cart/CartSummarySidebar'

// Collapsible promo code input connected to CartContext
export default function PromoCodeBox({ subtotal, onDiscount }) {
  const { coupon: applied, applyCoupon, removeCoupon } = useCart()
  const [open, setOpen]     = useState(false)
  const [code, setCode]     = useState('')
  const [error, setError]   = useState('')

  function applyCode() {
    const key = code.trim().toUpperCase()
    if (!key) { setError('Please enter a promo code.'); return }
    const promo = VALID_COUPONS[key]
    if (!promo) {
      setError('Invalid code. Try URBAN10, FIRST20, or SAVE200.')
      return
    }
    applyCoupon(promo)
    setError('')
    setCode('')
  }

  function handleRemove() {
    removeCoupon()
    setCode('')
    setError('')
  }

  return (
    <div className="border-t border-[#e8ddd5] pt-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-[#4d4541] hover:text-[#1c1713]"
      >
        <span className="flex items-center gap-2">
          <i className="fa-solid fa-tag text-[#b0875a]" />
          Have a promo code?
        </span>
        <i className={`fa-solid fa-chevron-${open ? 'up' : 'down'} text-[10px] text-[#8a807a]`} />
      </button>

      {open && (
        <div className="mt-3">
          {applied ? (
            <div className="flex items-center justify-between rounded-[12px] border border-[#b0875a] bg-[#f7eee7] px-3 py-2.5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#b0875a]">
                  {applied.code} applied
                </p>
                <p className="mt-0.5 text-[10px] text-[#4d4541]">{applied.label}</p>
              </div>
              <button type="button" onClick={handleRemove} className="text-[#8a807a] hover:text-[#1c1713]">
                <i className="fa-solid fa-xmark text-sm" />
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                value={code}
                onChange={(e) => { setCode(e.target.value.toUpperCase()); setError('') }}
                onKeyDown={(e) => e.key === 'Enter' && applyCode()}
                placeholder="e.g. URBAN10"
                className="flex-1 rounded-[10px] border border-[#d9cdc4] bg-white px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#1c1713] outline-none placeholder:normal-case placeholder:tracking-normal placeholder:text-[#8a807a] focus:border-[#b0875a]"
              />
              <button
                type="button"
                onClick={applyCode}
                className="shrink-0 rounded-[10px] bg-[#1c1713] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#b0875a]"
              >
                Apply
              </button>
            </div>
          )}
          {error && (
            <p className="mt-2 flex items-center gap-1 text-[11px] text-[#a65f42]">
              <i className="fa-solid fa-circle-exclamation text-[10px]" /> {error}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
