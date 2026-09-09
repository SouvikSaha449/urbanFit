import { memo, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import QuickViewModal from '../catalog/QuickViewModal'
import { getColorMeta } from '../../utils/colors'
import PriceTag from '../ui/PriceTag'
import WishlistButton from '../ui/WishlistButton'

const ProductCard = memo(function ProductCard({ product }) {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false)
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] ?? 'Default')
  const [colorIndex, setColorIndex] = useState(0)

  const onSale = product.originalPrice > product.price
  const discountPct = onSale
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const activeImage = (product.images && product.images[colorIndex]) || product.image

  const handleOpenModal = useCallback((e) => {
    e?.preventDefault()
    e?.stopPropagation()
    setIsQuickViewOpen(true)
  }, [])

  return (
    <>
      <article className="group flex flex-col justify-between min-w-0 transition-all duration-200 w-full">
        <div>
          {/* Image Container */}
          <div className="relative overflow-hidden rounded-[10px] sm:rounded-[14px] bg-[#f5f1ee] aspect-[3/4] w-full">
            <Link to={`/product/${product.id}`} className="block h-full w-full">
              <img
                src={activeImage}
                alt={product.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {onSale && (
                <span className="absolute left-2 top-2 rounded-full bg-[#1c1713] px-2 py-0.5 text-[8px] sm:text-[9px] font-extrabold uppercase tracking-[0.1em] text-white shadow-xs">
                  -{discountPct}%
                </span>
              )}
            </Link>

            <WishlistButton
              product={product}
              variant="floating"
              size="sm"
              className="absolute right-2 top-2 !h-9 !w-9 sm:!h-7 sm:!w-7"
            />

            {/* Mobile Quick-Add: Small + bag button at bottom-right of image (ASOS pattern) */}
            <button
              type="button"
              onClick={handleOpenModal}
              className="sm:hidden absolute right-2 bottom-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#1c1713]/90 text-white shadow-md backdrop-blur-xs active:scale-90 transition-transform cursor-pointer"
              aria-label={`Quick add ${product.title} to bag`}
            >
              <i className="fa-solid fa-plus text-[10px]" />
            </button>

            {/* Desktop Slide-up Quick Add Button (Full Width, Eye Icon Removed) */}
            <div className="absolute inset-x-2 bottom-2 hidden sm:flex items-center opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition duration-200">
              <button
                type="button"
                onClick={handleOpenModal}
                className="w-full flex items-center justify-center gap-1.5 rounded-full bg-[#1c1713]/95 backdrop-blur-md py-1.5 px-2.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition shadow-md cursor-pointer"
              >
                <i className="fa-solid fa-bag-shopping text-[8px]" />
                <span>Quick Add</span>
              </button>
            </div>
          </div>

          {/* Typography Metadata */}
          <div className="mt-2 sm:mt-3 space-y-0.5 sm:space-y-1 text-left min-w-0">
            {/* Category label — hidden on mobile (user is already in category) */}
            <p className="hidden sm:block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#8a807a] truncate">
              {product.category?.replaceAll('-', ' ')}
            </p>

            <Link
              to={`/product/${product.id}`}
              className="block text-xs sm:text-sm font-semibold text-[#1c1713] hover:text-[#b0875a] transition leading-snug line-clamp-1 sm:line-clamp-2"
              title={product.title}
            >
              {product.title}
            </Link>

            {/* Price Line & Color Swatches */}
            <div className="flex items-center justify-between gap-1 pt-0.5 sm:pt-1">
              <PriceTag
                price={product.price}
                originalPrice={product.originalPrice}
                size="sm"
                showBadge={false}
              />

              {/* Mobile: show color count as text */}
              {product.colors?.length > 1 && (
                <span className="sm:hidden text-[10px] font-semibold text-[#8a807a] shrink-0">
                  +{product.colors.length - 1} colors
                </span>
              )}

              {/* Desktop: full color swatches */}
              {product.colors?.length > 1 && (
                <div className="hidden sm:flex items-center gap-1.5 shrink-0" title={`${product.colors.length} colours available`}>
                  {product.colors.slice(0, 4).map((c, idx) => {
                    const meta = getColorMeta(c)
                    const isCur = selectedColor === c
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          setSelectedColor(c)
                          setColorIndex(idx)
                        }}
                        title={c}
                        aria-label={`Select ${c}`}
                        className={`h-3.5 w-3.5 rounded-full transition-transform cursor-pointer ${
                          isCur ? 'scale-125 ring-1 ring-[#1c1713] ring-offset-1' : 'hover:scale-125'
                        } ${meta.border ? 'border border-[#d9cdc4]' : ''}`}
                        style={{ backgroundColor: meta.hex }}
                      />
                    )
                  })}
                  {product.colors.length > 4 && (
                    <span className="text-[10px] font-bold text-[#8a807a]">+{product.colors.length - 4}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </article>

      <QuickViewModal
        product={product}
        initialColor={selectedColor}
        initialColorIndex={colorIndex}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </>
  )
})

export default ProductCard
