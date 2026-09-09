import { useCurrency } from '../../contexts/CurrencyContext'

/**
 * PriceTag — Standardized Currency & Discount Formatter Primitive
 *
 * Automatically converts currency dynamically (INR, USD, EUR, GBP, AED),
 * calculates discount percentages, and renders strikethrough original prices.
 *
 * @param {number} price - Sale price in INR
 * @param {number} [originalPrice] - Previous MSRP / Original price in INR
 * @param {'xs'|'sm'|'md'|'lg'|'xl'} [size='md'] - Font size scale
 * @param {boolean} [showBadge=true] - Whether to render discount badge
 * @param {'inline'|'stacked'} [layout='inline'] - Layout direction
 * @param {string} [className=''] - Custom container classes
 */
export default function PriceTag({
  price = 0,
  originalPrice,
  size = 'md',
  showBadge = true,
  layout = 'inline',
  className = '',
}) {
  const { formatPrice } = useCurrency()

  const onSale = originalPrice && originalPrice > price
  const discountPct = onSale
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0

  const sizeClasses = {
    xs: {
      price: 'text-xs font-bold text-[#1c1713]',
      original: 'text-[10px] text-[#8a807a]',
      badge: 'text-[8px] px-1.5 py-0.5',
    },
    sm: {
      price: 'text-sm font-extrabold text-[#1c1713]',
      original: 'text-xs text-[#8a807a]',
      badge: 'text-[9px] px-1.5 py-0.5',
    },
    md: {
      price: 'text-base font-extrabold text-[#1c1713]',
      original: 'text-xs sm:text-sm text-[#8a807a]',
      badge: 'text-[9px] px-2 py-0.5',
    },
    lg: {
      price: 'text-xl sm:text-2xl font-extrabold text-[#1c1713]',
      original: 'text-sm sm:text-base text-[#8a807a]',
      badge: 'text-[10px] px-2 py-0.5',
    },
    xl: {
      price: 'text-2xl sm:text-3xl font-extrabold text-[#1c1713]',
      original: 'text-sm sm:text-base text-[#8a807a]',
      badge: 'text-[10px] px-2.5 py-0.5',
    },
  }

  const s = sizeClasses[size] || sizeClasses.md

  return (
    <div
      className={`flex ${layout === 'stacked' ? 'flex-col items-start' : 'items-baseline'} gap-1.5 sm:gap-2 ${className}`}
    >
      <span className={`${s.price} ${onSale ? '!text-[#c0392b]' : ''}`}>
        {formatPrice(price)}
      </span>

      {onSale && (
        <>
          <span className={`${s.original} line-through decoration-[#8a807a]/60`}>
            {formatPrice(originalPrice)}
          </span>

          {showBadge && discountPct > 0 && (
            <span
              className={`rounded-full bg-[#1c1713] font-extrabold uppercase tracking-[0.08em] text-white shrink-0 ${s.badge}`}
            >
              -{discountPct}%
            </span>
          )}
        </>
      )}
    </div>
  )
}
