import { useWishlist } from '../../contexts/WishlistContext'
import { useToast } from '../../contexts/ToastContext'

/**
 * WishlistButton — Standardized Wishlist Heart Action Primitive
 *
 * Automatically checks current wishlist state, handles toggles with
 * toast notifications, and supports various UI placements.
 *
 * @param {object} product - Product data object
 * @param {'floating'|'circle'|'pill'|'icon-only'} [variant='circle'] - Button visual style
 * @param {'sm'|'md'|'lg'} [size='md'] - Button size
 * @param {string} [className=''] - Additional CSS classes
 */
export default function WishlistButton({
  product,
  variant = 'circle',
  size = 'md',
  className = '',
}) {
  const { isWishlisted, toggleWishlist } = useWishlist()
  const { addToast } = useToast()

  if (!product) return null

  const active = isWishlisted(product.id)

  function handleToggle(e) {
    e.preventDefault()
    e.stopPropagation()

    const nextState = !active
    toggleWishlist(product)
    addToast({
      message: nextState
        ? `Saved ${product.title} to wishlist`
        : `Removed ${product.title} from wishlist`,
      type: nextState ? 'success' : 'info',
      action: nextState ? { label: 'Wishlist', href: '/wishlist' } : null,
    })
  }

  // Size styling maps
  const sizeMap = {
    sm: {
      btn: 'h-8 w-8 text-xs',
      icon: 'text-xs',
      pill: 'px-3 py-1.5 text-xs',
    },
    md: {
      btn: 'h-10 w-10 text-sm',
      icon: 'text-sm',
      pill: 'px-4 py-2 text-xs',
    },
    lg: {
      btn: 'h-12 w-12 sm:h-14 sm:w-14 text-base',
      icon: 'text-base',
      pill: 'px-5 py-2.5 text-sm',
    },
  }

  const s = sizeMap[size] || sizeMap.md

  // 1. Floating Card overlay badge
  if (variant === 'floating') {
    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-label={active ? 'Remove from wishlist' : 'Save to wishlist'}
        className={`flex ${s.btn} items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 cursor-pointer shadow-md ${
          active
            ? 'bg-[#1c1713] text-[#b0875a] shadow-[0_4px_12px_rgba(28,23,19,0.35)] scale-105'
            : 'bg-white/90 text-[#1c1713] hover:bg-[#1c1713] hover:text-white'
        } ${className}`}
      >
        <i
          className={`${
            active ? 'fa-solid text-[#b0875a]' : 'fa-regular'
          } fa-heart ${s.icon} transition-transform active:scale-125`}
        />
      </button>
    )
  }

  // 2. Full Pill with Label
  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={handleToggle}
        className={`inline-flex items-center gap-2 rounded-full border font-bold uppercase tracking-[0.12em] transition cursor-pointer ${s.pill} ${
          active
            ? 'border-[#b0875a] bg-[#f7eee7] text-[#a65f42]'
            : 'border-[#d9cdc4] bg-white text-[#1c1713] hover:border-[#b0875a] hover:text-[#b0875a]'
        } ${className}`}
      >
        <i className={`${active ? 'fa-solid' : 'fa-regular'} fa-heart ${s.icon}`} />
        <span>{active ? 'Saved' : 'Wishlist'}</span>
      </button>
    )
  }

  // 3. Icon Only
  if (variant === 'icon-only') {
    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-label={active ? 'Remove from wishlist' : 'Save to wishlist'}
        className={`text-[#8a807a] hover:text-[#b0875a] transition cursor-pointer p-1 ${className}`}
      >
        <i className={`${active ? 'fa-solid text-[#a65f42]' : 'fa-regular'} fa-heart ${s.icon}`} />
      </button>
    )
  }

  // 4. Default Circle
  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={active ? 'Remove from wishlist' : 'Save to wishlist'}
      className={`flex ${s.btn} items-center justify-center rounded-full border transition cursor-pointer shrink-0 shadow-2xs ${
        active
          ? 'border-[#b0875a] bg-[#f7eee7] text-[#a65f42]'
          : 'border-[#d9cdc4] bg-white text-[#1c1713] hover:border-[#b0875a] hover:text-[#b0875a]'
      } ${className}`}
    >
      <i className={`${active ? 'fa-solid' : 'fa-regular'} fa-heart ${s.icon}`} />
    </button>
  )
}
