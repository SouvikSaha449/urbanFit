import { Link } from 'react-router-dom'
import PriceTag from './PriceTag'
import QuantityStepper from './QuantityStepper'
import ImageWithFallback from './ImageWithFallback'

/**
 * OrderItemRow — Standardized Item Row Component
 *
 * Used uniformly across Cart Drawer, Checkout Summary, Order History,
 * Returns, and Confirmation screens.
 *
 * @param {object} item - Item object { id, title, image, price, quantity, selectedSize, selectedColor }
 * @param {'cart'|'summary'|'order'|'selectable'} [variant='summary'] - Display mode
 * @param {boolean} [selected=false] - For selectable mode
 * @param {Function} [onSelect] - Select checkbox handler
 * @param {Function} [onUpdateQty] - Quantity change handler (newQty)
 * @param {Function} [onRemove] - Item deletion handler
 * @param {Function} [onReorder] - Re-purchase handler
 */
export default function OrderItemRow({
  item,
  variant = 'summary',
  selected = false,
  onSelect,
  onUpdateQty,
  onRemove,
  onReorder,
  className = '',
}) {
  if (!item) return null

  const itemTotal = (item.price || 0) * (item.quantity || 1)

  return (
    <div
      className={`flex items-center gap-3 rounded-[16px] border border-[#efe4dc] bg-white p-3 transition-colors ${
        selected ? 'border-[#1c1713] bg-[#fffaf7]' : ''
      } ${className}`}
    >
      {/* Optional Checkbox for Returns */}
      {variant === 'selectable' && onSelect && (
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onSelect(item.id || item.cartKey)}
          className="accent-[#1c1713] h-4 w-4 rounded cursor-pointer shrink-0"
        />
      )}

      {/* Thumbnail */}
      <ImageWithFallback
        src={item.image}
        alt={item.title}
        aspectRatio="aspect-[3/4]"
        className="h-16 w-13 sm:h-20 sm:w-16 rounded-[10px] shrink-0"
      />

      {/* Info Block */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/product/${item.id}`}
            className="text-xs font-bold text-[#1c1713] hover:text-[#b0875a] transition truncate block"
          >
            {item.title}
          </Link>

          {/* Remove Cross in Cart mode */}
          {variant === 'cart' && onRemove && (
            <button
              type="button"
              onClick={() => onRemove(item.cartKey || item.id)}
              aria-label="Remove item"
              className="text-[#8a807a] hover:text-[#a65f42] transition p-0.5 cursor-pointer"
            >
              <i className="fa-solid fa-xmark text-xs" />
            </button>
          )}
        </div>

        {/* Badges: Size & Color */}
        <p className="mt-0.5 text-[10px] sm:text-[11px] font-semibold text-[#8a807a] uppercase tracking-[0.06em]">
          {item.selectedSize ? `Size: ${item.selectedSize}` : ''}
          {item.selectedSize && item.selectedColor ? ' · ' : ''}
          {item.selectedColor ? `Color: ${item.selectedColor}` : ''}
        </p>

        {/* Pricing & Controls Row */}
        <div className="mt-2 flex items-center justify-between">
          <div>
            <PriceTag price={itemTotal} size="xs" showBadge={false} />
            {item.quantity > 1 && (
              <span className="text-[9.5px] text-[#8a807a]">
                (₹{item.price.toLocaleString('en-IN')} each)
              </span>
            )}
          </div>

          {/* Interactive QuantityStepper in Cart mode */}
          {variant === 'cart' && onUpdateQty && (
            <QuantityStepper
              value={item.quantity}
              min={1}
              max={10}
              size="sm"
              onChange={(newQty) => onUpdateQty(item.cartKey || item.id, newQty)}
            />
          )}

          {/* Static Quantity pill in Summary mode */}
          {variant === 'summary' && (
            <span className="rounded-full bg-[#f5f1ee] px-2 py-0.5 text-[10px] font-bold text-[#8a807a]">
              Qty: {item.quantity}
            </span>
          )}

          {/* Buy Again button in Order history mode */}
          {variant === 'order' && onReorder && (
            <button
              type="button"
              onClick={() => onReorder(item)}
              className="rounded-full border border-[#d9cdc4] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1c1713] hover:border-[#b0875a] hover:text-[#b0875a] transition cursor-pointer"
            >
              Buy Again
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
