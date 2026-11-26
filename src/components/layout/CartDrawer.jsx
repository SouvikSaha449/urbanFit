import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'
import { useCurrency } from '@/contexts/CurrencyContext'
import BaseDrawer from '@/components/ui/BaseDrawer'
import OrderItemRow from '@/components/ui/OrderItemRow'

export default function CartDrawer({ isOpen, onClose }) {
  const { items, updateQuantity, removeFromCart, subtotal, totalItems } = useCart()
  const { formatPrice } = useCurrency()
  const freeShippingThreshold = 999
  const progressPct = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100))
  const amountNeeded = Math.max(0, freeShippingThreshold - subtotal)

  return (
    <BaseDrawer
      isOpen={isOpen}
      onClose={onClose}
      side="right"
      title="Shopping Bag"
      badge={
        <span className="flex h-5 items-center justify-center rounded-full bg-[#f1e8e2] px-2 text-[10px] font-bold text-[#8a807a]">
          {totalItems}
        </span>
      }
      maxWidth="max-w-md"
    >

      <div className="border-b border-[#efe4dc] bg-[#f7f2ee] px-6 py-3.5 shrink-0">
        {amountNeeded > 0 ? (
          <p className="text-xs font-semibold text-[#4d4541]">
            Add <span className="font-bold text-[#1c1713]">{formatPrice(amountNeeded)}</span> more for <span className="text-[#5a8a6a]">FREE Delivery</span>
          </p>
        ) : (
          <p className="text-xs font-bold text-[#5a8a6a] flex items-center gap-1.5">
            <i className="fa-solid fa-truck-fast text-[11px]" />
            You unlocked FREE Express Delivery!
          </p>
        )}
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#e8ddd5]">
          <div
            className="h-full rounded-full bg-[#b0875a] transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
        {items.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center py-12">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f1e8e2] text-xl text-[#8a807a]">
              <i className="fa-solid fa-bag-shopping" />
            </div>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.14em] text-[#1c1713]">Your bag is empty</p>
            <p className="mt-2 text-xs text-[#8a807a]">Explore our latest collection and find something elevated.</p>
            <Link
              href="/products"
              onClick={onClose}
              className="mt-5 rounded-full bg-[#1c1713] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#b0875a]"
            >
              Shop Collection
            </Link>
          </div>
        ) : (
          items.map((item) => (
            <OrderItemRow
              key={item.cartKey ?? item.id}
              item={item}
              variant="cart"
              onUpdateQty={updateQuantity}
              onRemove={removeFromCart}
            />
          ))
        )}
      </div>

      {items.length > 0 && (
        <div className="border-t border-[#efe4dc] bg-white p-6 space-y-4 shrink-0">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-[#8a807a]">Estimated Subtotal</span>
            <span className="text-base font-bold text-[#1c1713]">{formatPrice(subtotal)}</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/cart"
              onClick={onClose}
              className="flex items-center justify-center rounded-full border border-[#1c1713] py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#1c1713] transition hover:bg-[#1c1713] hover:text-white cursor-pointer"
            >
              View Bag
            </Link>
            <Link
              href="/checkout"
              onClick={onClose}
              className="flex items-center justify-center rounded-full bg-[#1c1713] py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#b0875a] cursor-pointer shadow-md"
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </BaseDrawer>
  )
}
