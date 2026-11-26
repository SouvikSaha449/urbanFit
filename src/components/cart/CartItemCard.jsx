import Link from 'next/link'
import Image from 'next/image'
import { useWishlist } from '@/contexts/WishlistContext'
import { useToast } from '@/contexts/ToastContext'
import PriceTag from '@/components/ui/PriceTag'

export default function CartItemCard({ item, onUpdateQuantity, onRemove }) {
  const { toggleWishlist, isWishlisted } = useWishlist()
  const { addToast } = useToast()
  const itemKey = item.cartKey ?? item.id

  function handleMoveToWishlist() {
    if (!isWishlisted(item.id)) {
      toggleWishlist(item)
    }
    onRemove(itemKey)
    addToast({
      message: `Moved ${item.title} to wishlist`,
      type: 'info',
      action: { label: 'Wishlist', href: '/wishlist' }
    })
  }

  return (
    <div className="grid grid-cols-[5.5rem_1fr] gap-3.5 rounded-[18px] border border-[#efe4dc] bg-white p-3.5 sm:grid-cols-[7rem_1fr] sm:gap-5 sm:p-4 shadow-2xs">
      <Link href={`/product/${item.id}`} className="relative block overflow-hidden rounded-[12px] bg-[#f5f1ee] aspect-[3/4]">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 88px, 112px"
          className="object-cover object-[center_top] transition-transform duration-300 hover:scale-105"
        />
      </Link>

      <div className="flex min-w-0 flex-col justify-between gap-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#8a807a]">
                {item.category?.replaceAll('-', ' ') || 'Apparel'}
              </p>
              <Link
                href={`/product/${item.id}`}
                className="text-sm font-bold uppercase tracking-wide text-[#1c1713] hover:text-[#b0875a] transition block mt-0.5 line-clamp-1"
              >
                {item.title}
              </Link>
            </div>

            <button
              type="button"
              onClick={() => onRemove(itemKey)}
              aria-label="Remove item"
              className="text-[#8a807a] hover:text-[#a65f42] transition p-1 cursor-pointer"
            >
              <i className="fa-regular fa-trash-can text-xs" />
            </button>
          </div>

          <div className="mt-1 flex items-baseline gap-2">
            <PriceTag price={item.price * item.quantity} size="sm" showBadge={false} />
            {item.quantity > 1 && (
              <span className="text-[10px] text-[#8a807a]">
                (₹{item.price.toLocaleString('en-IN')} each)
              </span>
            )}
          </div>

          {(item.selectedSize || item.selectedColor) && (
            <div className="mt-1.5 flex flex-wrap gap-1.5 text-[10px] font-semibold text-[#5d534f]">
              {item.selectedSize && (
                <span className="rounded bg-[#f7f2ee] px-2 py-0.5 border border-[#efe4dc]">
                  Size: {item.selectedSize}
                </span>
              )}
              {item.selectedColor && (
                <span className="rounded bg-[#f7f2ee] px-2 py-0.5 border border-[#efe4dc]">
                  Color: {item.selectedColor}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#efe4dc]/60 pt-2.5">

          <div className="flex items-center rounded-full border border-[#d9cdc4] bg-[#fffaf7] p-0.5">
            <button
              type="button"
              onClick={() => onUpdateQuantity(itemKey, Math.max(1, item.quantity - 1))}
              disabled={item.quantity <= 1}
              className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-[#1c1713] hover:bg-white disabled:opacity-30 cursor-pointer"
            >
              -
            </button>
            <span className="w-7 text-center text-xs font-bold text-[#1c1713]">{item.quantity}</span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(itemKey, Math.min(10, item.quantity + 1))}
              disabled={item.quantity >= 10}
              className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-[#1c1713] hover:bg-white disabled:opacity-30 cursor-pointer"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleMoveToWishlist}
            className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8a807a] hover:text-[#b0875a] transition flex items-center gap-1 cursor-pointer"
          >
            <i className="fa-regular fa-heart text-[9px]" />
            <span>Save for Later</span>
          </button>
        </div>
      </div>
    </div>
  )
}
