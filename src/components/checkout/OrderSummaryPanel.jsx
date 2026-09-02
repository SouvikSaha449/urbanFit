import { useState } from 'react'
import { Link } from 'react-router-dom'
import PromoCodeBox from './PromoCodeBox'
import { useOrders } from '../../contexts/OrdersContext'
import OrderItemRow from '../ui/OrderItemRow'
import PriceTag from '../ui/PriceTag'

const FREE_SHIPPING_THRESHOLD = 999
const DELIVERY_FEE = 99

export default function OrderSummaryPanel({ items, subtotal, totalItems, discount, setDiscount, step, onContinue, onPlace }) {
  const { coins } = useOrders()
  const [coinsApplied, setCoinsApplied] = useState(false)
  // Mobile: collapsed by default so the form is the first thing users see
  const [mobileExpanded, setMobileExpanded] = useState(false)

  const coinBalance    = coins?.balance || 250
  const coinDiscount   = coinsApplied ? Math.min(coinBalance, subtotal - discount) : 0
  const deliveryFee    = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_FEE
  const finalTotal     = Math.max(0, subtotal - discount - coinDiscount) + deliveryFee
  const totalSavings   = discount + coinDiscount + (deliveryFee === 0 && subtotal > 0 ? DELIVERY_FEE : 0)

  return (
    <aside className="h-fit lg:sticky lg:top-28">

      {/* ── Mobile collapsible header (hidden at md+ where summary is always open) ─── */}
      <button
        type="button"
        onClick={() => setMobileExpanded((v) => !v)}
        className="md:hidden w-full flex items-center justify-between rounded-[18px] border border-[#efe4dc] bg-[#fffaf7] px-4 py-3.5 shadow-2xs"
        aria-expanded={mobileExpanded}
        aria-controls="order-summary-body"
      >
        <div className="flex items-center gap-2.5">
          <i className="fa-solid fa-bag-shopping text-sm text-[#b0875a]" />
          <span className="text-sm font-bold text-[#1c1713]">
            {mobileExpanded ? 'Hide' : 'Show'} order summary
          </span>
          <span className="rounded-full bg-[#1c1713] px-2 py-0.5 text-[10px] font-bold text-white">
            {totalItems}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-extrabold text-[#1c1713]">₹{finalTotal.toLocaleString('en-IN')}</span>
          <i className={`fa-solid fa-chevron-${mobileExpanded ? 'up' : 'down'} text-xs text-[#8a807a] transition-transform duration-200`} />
        </div>
      </button>

      {/* ── Summary body (always visible on md+, toggle on mobile only) ──────── */}
      <div
        id="order-summary-body"
        className={`rounded-[22px] border border-[#efe4dc] bg-[#fffaf7] shadow-2xs overflow-hidden transition-all duration-300 ${
          mobileExpanded ? 'mt-2 max-h-[2000px] opacity-100' : 'max-h-0 opacity-0 border-0'
        } md:mt-0 md:max-h-none md:opacity-100 md:border md:block`}
      >
        <div className="p-5 lg:p-6">

          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[#efe4dc] pb-3">
            <h2 className="text-base font-extrabold uppercase tracking-[0.14em] text-[#1c1713]">
              Order Summary
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-[#8a807a]">
                {totalItems} {totalItems === 1 ? 'piece' : 'pieces'}
              </span>
              <Link
                to="/cart"
                className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#b0875a] hover:text-[#1c1713] transition flex items-center gap-1"
              >
                <i className="fa-solid fa-pen-to-square text-[9px]" />
                Edit Bag
              </Link>
            </div>
          </div>

          {/* Item list */}
          <div className="mt-4 space-y-2.5 border-b border-[#efe4dc] pb-4 max-h-60 overflow-y-auto no-scrollbar">
            {items.map((item) => (
              <OrderItemRow
                key={item.cartKey ?? item.id}
                item={item}
                variant="summary"
              />
            ))}
          </div>

          {/* Promo Code */}
          <div className="mt-4">
            <PromoCodeBox subtotal={subtotal} onDiscount={setDiscount} />
          </div>

          {/* Coins Loyalty */}
          {coinBalance > 0 && (
            <div className="mt-3 rounded-[12px] border border-[#efe4dc] bg-white p-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={coinsApplied}
                  onChange={(e) => setCoinsApplied(e.target.checked)}
                  className="accent-[#1c1713] h-4 w-4 rounded cursor-pointer"
                />
                <div className="flex-1">
                  <p className="text-[11px] font-bold text-[#1c1713] flex items-center gap-1.5">
                    🪙 Redeem {coinBalance} Coins
                    <span className="text-[9px] font-extrabold text-[#5a8a6a] bg-[#f2f8f4] px-1.5 py-0.5 rounded">Save ₹{coinBalance}</span>
                  </p>
                  <p className="text-[9px] text-[#8a807a]">1 Coin = ₹1 · UrbanFit Rewards balance</p>
                </div>
              </label>
            </div>
          )}

          {/* Price breakdown */}
          <div className="mt-4 space-y-2 text-xs text-[#4d4541]">
            <div className="flex justify-between">
              <span>Bag Subtotal</span>
              <span className="font-semibold text-[#1c1713]">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-[#5a8a6a]">
                <span className="flex items-center gap-1.5 font-semibold">
                  <i className="fa-solid fa-tag text-[10px]" /> Promo Voucher
                </span>
                <span className="font-bold">−₹{discount.toLocaleString('en-IN')}</span>
              </div>
            )}

            {coinsApplied && (
              <div className="flex justify-between text-[#b0875a]">
                <span className="flex items-center gap-1.5 font-semibold">
                  <i className="fa-solid fa-coins text-[10px]" /> UrbanFit Coins
                </span>
                <span className="font-bold">−₹{coinDiscount.toLocaleString('en-IN')}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Shipping & Handling</span>
              <span className={`font-semibold ${deliveryFee === 0 ? 'text-[#5a8a6a]' : 'text-[#1c1713]'}`}>
                {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
              </span>
            </div>

            {/* Separator + total */}
            <div className="flex justify-between border-t border-[#efe4dc] pt-3 text-sm font-extrabold text-[#1c1713]">
              <span>Grand Total</span>
              <span className="text-base">₹{finalTotal.toLocaleString('en-IN')}</span>
            </div>

            {/* Savings callout */}
            {totalSavings > 0 && (
              <p className="text-center text-[10px] font-bold text-[#5a8a6a] bg-[#f2f8f4] rounded-full py-1.5">
                🎉 You save ₹{totalSavings.toLocaleString('en-IN')} on this order!
              </p>
            )}
          </div>

          {/* Primary CTA */}
          <div className="mt-5">
            {step === 1 ? (
              <button
                type="button"
                onClick={onContinue}
                className="min-h-12 w-full rounded-full bg-[#1c1713] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md transition hover:bg-[#b0875a] cursor-pointer"
              >
                Continue to Payment
              </button>
            ) : (
              <button
                type="button"
                onClick={onPlace}
                className="min-h-12 w-full rounded-full bg-[#1c1713] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md transition hover:bg-[#b0875a] cursor-pointer flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-lock text-[10px]" />
                <span>Place Order · ₹{finalTotal.toLocaleString('en-IN')}</span>
              </button>
            )}
          </div>

          {/* Trust line */}
          <p className="mt-4 text-center text-[10px] text-[#8a807a] flex items-center justify-center gap-1.5">
            <i className="fa-solid fa-shield-halved text-[#5a8a6a]" />
            <span>100% Encrypted · 30-Day Easy Returns</span>
          </p>

        </div>
      </div>
    </aside>
  )
}
