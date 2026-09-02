import { useState, useMemo, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useToast } from '../../contexts/ToastContext'
import { useCart } from '../../contexts/CartContext'
import PriceTag from '../ui/PriceTag'
import Button from '../ui/Button'

// Returns a Date n business days from today (skips Sat/Sun)
function addBusinessDays(date, days) {
  let result = new Date(date)
  let added = 0
  while (added < days) {
    result.setDate(result.getDate() + 1)
    if (result.getDay() !== 0 && result.getDay() !== 6) added++
  }
  return result
}

function formatDeliveryDate(date) {
  return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
}

export const VALID_COUPONS = {
  URBAN10:  { code: 'URBAN10',  discountPct: 10, label: '10% Seasonal Discount' },
  FIRSTFIT: { code: 'FIRSTFIT', discountPct: 20, label: '20% First Order Perk' },
  FIRST20:  { code: 'FIRST20',  discountPct: 20, label: '20% off your first order' },
  GOLD20:   { code: 'GOLD20',   discountPct: 20, label: '20% VIP Member Perk' },
  SAVE200:  { code: 'SAVE200',  discountFlat: 200, label: '₹200 Instant Off' },
  FREESHIP: { code: 'FREESHIP', discountPct: 0, label: 'Free shipping on any order' },
}

export default function CartSummarySidebar({ totalItems, subtotal }) {
  const { addToast } = useToast()
  const { coupon: appliedCoupon, applyCoupon, removeCoupon, couponDiscount: discountAmount } = useCart()
  const [couponInput, setCouponInput] = useState('')
  const [couponError, setCouponError] = useState('')
  const [isGiftWrap, setIsGiftWrap] = useState(false)
  const [giftMessage, setGiftMessage] = useState('')

  const freeShippingThreshold = 999
  const isFreeShipping = subtotal >= freeShippingThreshold || appliedCoupon?.code === 'FREESHIP'
  const amountNeeded = Math.max(0, freeShippingThreshold - subtotal)
  const progressPct = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100))

  const giftWrapFee = isGiftWrap ? 49 : 0
  const shippingFee = isFreeShipping ? 0 : 99
  const finalTotal = Math.max(0, subtotal - discountAmount) + shippingFee + giftWrapFee

  const handleApplyCoupon = useCallback(
    (e) => {
      e?.preventDefault()
      const clean = couponInput.trim().toUpperCase()
      if (!clean) return

      if (VALID_COUPONS[clean]) {
        applyCoupon(VALID_COUPONS[clean])
        setCouponError('')
        setCouponInput('')
        addToast({
          message: `Coupon "${clean}" applied successfully!`,
          type: 'success',
        })
      } else {
        setCouponError('Invalid code. Try URBAN10 or FIRSTFIT')
      }
    },
    [couponInput, applyCoupon, addToast]
  )

  const handleRemoveCoupon = useCallback(() => {
    removeCoupon()
    setCouponError('')
    addToast({
      message: 'Coupon removed',
      type: 'info',
    })
  }, [removeCoupon, addToast])

  return (
    <aside className="rounded-[24px] border border-[#efe4dc] bg-white p-5 sm:p-7 shadow-2xs space-y-6">
      <h2 className="text-base font-bold uppercase tracking-[0.14em] text-[#1c1713] border-b border-[#efe4dc] pb-4">
        Order Summary
      </h2>

      {/* Free Delivery Meter */}
      <div className="rounded-[16px] border border-[#efe4dc] bg-[#fffaf7] p-3.5 space-y-2">
        <p className="text-xs font-bold text-[#4d4541]">
          {isFreeShipping
            ? '🎉 Free Express Delivery Unlocked!'
            : `Add ₹${amountNeeded.toLocaleString('en-IN')} for Free Delivery`}
        </p>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e8ddd5]">
          <div
            className="h-full rounded-full bg-[#b0875a] transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Promo Code Form & Quick-Apply Chips */}
      <div className="space-y-2.5">
        <form onSubmit={handleApplyCoupon} className="flex gap-2">
          <input
            type="text"
            value={couponInput}
            onChange={(e) => setCouponInput(e.target.value)}
            placeholder="Promo code (e.g. FIRST20)"
            className="flex-1 rounded-[12px] border border-[#efe4dc] bg-[#fffaf7] px-3.5 py-2 text-xs font-medium uppercase text-[#1c1713] outline-none placeholder:text-[#8a807a] focus:border-[#1c1713]"
          />
          <Button size="sm" type="submit" variant="secondary">
            Apply
          </Button>
        </form>

        {/* Quick-Apply Suggestion Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#8a807a]">Available:</span>
          {Object.values(VALID_COUPONS).slice(0, 3).map((cp) => {
            const isApplied = appliedCoupon?.code === cp.code
            return (
              <button
                key={cp.code}
                type="button"
                onClick={() => {
                  if (isApplied) {
                    handleRemoveCoupon()
                  } else {
                    applyCoupon(cp)
                    setCouponError('')
                    setCouponInput('')
                    addToast({
                      message: `Applied ${cp.code} (${cp.label})! 🎉`,
                      type: 'success',
                    })
                  }
                }}
                className={`rounded-full px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1 ${
                  isApplied
                    ? 'bg-[#3b724e] text-white'
                    : 'border border-[#efe4dc] bg-[#f7f2ee] text-[#4d4541] hover:border-[#b0875a] hover:text-[#b0875a]'
                }`}
              >
                <i className={`fa-solid ${isApplied ? 'fa-check' : 'fa-tag'} text-[8px]`} />
                <span>{cp.code}</span>
              </button>
            )
          })}
        </div>

        {couponError && (
          <p className="text-[10px] font-semibold text-[#a65f42]">{couponError}</p>
        )}
        {appliedCoupon && (
          <div className="flex items-center justify-between rounded-[10px] bg-[#f2f8f4] px-3 py-1.5 text-xs text-[#3b724e]">
            <span className="font-bold">✓ {appliedCoupon.code} applied ({appliedCoupon.label})</span>
            <button
              type="button"
              onClick={handleRemoveCoupon}
              className="text-[#a65f42] hover:underline text-[10px] cursor-pointer"
            >
              Remove
            </button>
          </div>
        )}
      </div>

      {/* Gift Wrap Toggle */}
      <div className="rounded-[14px] border border-[#efe4dc] p-3 space-y-2">
        <label className="flex items-center justify-between text-xs font-bold text-[#1c1713] cursor-pointer">
          <span className="flex items-center gap-2">
            <i className="fa-solid fa-gift text-[#b0875a]" />
            Luxury Gift Packaging (+₹49)
          </span>
          <input
            type="checkbox"
            checked={isGiftWrap}
            onChange={(e) => setIsGiftWrap(e.target.checked)}
            className="accent-[#1c1713] h-4 w-4 rounded cursor-pointer"
          />
        </label>
        {isGiftWrap && (
          <input
            type="text"
            value={giftMessage}
            onChange={(e) => setGiftMessage(e.target.value)}
            placeholder="Personal gift note..."
            className="w-full rounded-[10px] border border-[#efe4dc] p-2 text-xs text-[#1c1713] outline-none"
          />
        )}
      </div>

      {/* Cost Breakdown */}
      <div className="space-y-2.5 text-xs text-[#5d534f] border-t border-[#efe4dc] pt-4">
        <div className="flex justify-between">
          <span>Subtotal ({totalItems} items)</span>
          <PriceTag price={subtotal} size="xs" showBadge={false} />
        </div>

        {discountAmount > 0 && (
          <div className="flex justify-between text-[#3b724e] font-bold">
            <span>Coupon Discount</span>
            <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
          </div>
        )}

        {isGiftWrap && (
          <div className="flex justify-between">
            <span>Gift Wrap</span>
            <span>₹49</span>
          </div>
        )}

        <div className="flex justify-between">
          <span>Estimated Delivery</span>
          <span className={isFreeShipping ? 'text-[#3b724e] font-bold' : ''}>
            {isFreeShipping ? 'FREE' : '₹99'}
          </span>
        </div>

        {/* Estimated delivery date */}
        <div className="rounded-[10px] bg-[#f2f8f4] px-3 py-2 flex items-center gap-2 text-[10px] font-semibold text-[#3b724e]">
          <i className="fa-solid fa-truck-fast text-[11px]" />
          <span>
            Delivered by {formatDeliveryDate(addBusinessDays(new Date(), isFreeShipping ? 3 : 5))}
            {' '}– {formatDeliveryDate(addBusinessDays(new Date(), isFreeShipping ? 5 : 7))}
          </span>
        </div>

        <div className="flex justify-between items-baseline border-t border-[#efe4dc] pt-3 text-sm font-extrabold text-[#1c1713]">
          <span>Grand Total</span>
          <PriceTag price={finalTotal} size="md" showBadge={false} />
        </div>
      </div>

      {/* Checkout CTA Button */}
      <Button to="/checkout" fullWidth size="lg">
        Proceed to Checkout
      </Button>
    </aside>
  )
}
