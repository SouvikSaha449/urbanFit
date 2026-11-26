'use client'

import { memo, useState, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import QuickViewModal from '@/components/catalog/QuickViewModal'
import { getColorMeta } from '@/utils/colors'
import PriceTag from '@/components/ui/PriceTag'
import WishlistButton from '@/components/ui/WishlistButton'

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

          <div className="relative overflow-hidden rounded-[10px] sm:rounded-[14px] bg-[#f5f1ee] aspect-[3/4] w-full">
            <Link href={`/product/${product.id}${selectedColor ? `?color=${encodeURIComponent(selectedColor)}` : ''}`} className="relative block h-full w-full">
              <Image
                src={activeImage}
                alt={product.title}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                  product.stock === 0 ? 'opacity-75 grayscale-[20%]' : ''
                }`}
              />
              {product.stock === 0 ? (
                <span className="absolute left-2 top-2 rounded-full bg-[#1c1713]/90 backdrop-blur-xs px-2 py-0.5 text-[8px] sm:text-[9px] font-extrabold uppercase tracking-[0.1em] text-white shadow-xs">
                  Sold Out
                </span>
              ) : onSale ? (
                <span className="absolute left-2 top-2 rounded-full bg-[#1c1713] px-2 py-0.5 text-[8px] sm:text-[9px] font-extrabold uppercase tracking-[0.1em] text-white shadow-xs">
                  -{discountPct}%
                </span>
              ) : null}
            </Link>

            <WishlistButton
              product={product}
              variant="floating"
              size="sm"
              className="absolute right-2 top-2 !h-9 !w-9 sm:!h-7 sm:!w-7"
            />

            <button
              type="button"
              onClick={handleOpenModal}
              disabled={product.stock === 0}
              className={`sm:hidden absolute right-2 bottom-2 z-10 flex h-7 w-7 items-center justify-center rounded-full shadow-md backdrop-blur-xs active:scale-90 transition-transform cursor-pointer ${
                product.stock === 0 ? 'bg-[#8a807a]/80 text-white cursor-not-allowed' : 'bg-[#1c1713]/90 text-white'
              }`}
              aria-label={`Quick add ${product.title} to bag`}
            >
              <i className={product.stock === 0 ? 'fa-regular fa-bell text-[9px]' : 'fa-solid fa-plus text-[10px]'} />
            </button>

            <div className="absolute inset-x-2 bottom-2 hidden sm:flex items-center opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition duration-200">
              <button
                type="button"
                onClick={handleOpenModal}
                className="w-full flex items-center justify-center gap-1.5 rounded-full bg-[#1c1713]/95 backdrop-blur-md py-1.5 px-2.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition shadow-md cursor-pointer"
              >
                <i className={product.stock === 0 ? 'fa-regular fa-bell text-[8px]' : 'fa-solid fa-bag-shopping text-[8px]'} />
                <span>{product.stock === 0 ? 'Notify Me' : 'Quick Add'}</span>
              </button>
            </div>
          </div>

          <div className="mt-2 sm:mt-3 space-y-0.5 sm:space-y-1 text-left min-w-0">

            <p className="hidden sm:block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#8a807a] truncate">
              {product.category?.replaceAll('-', ' ')}
            </p>

            <Link
              href={`/product/${product.id}${selectedColor ? `?color=${encodeURIComponent(selectedColor)}` : ''}`}
              className="block text-xs sm:text-sm font-semibold text-[#1c1713] hover:text-[#b0875a] transition leading-snug line-clamp-1 sm:line-clamp-2"
              title={product.title}
            >
              {product.title}
            </Link>

            <div className="flex items-center justify-between gap-1 pt-0.5 sm:pt-1">
              <PriceTag
                price={product.price}
                originalPrice={product.originalPrice}
                size="sm"
                showBadge={false}
              />

              {product.colors?.length > 1 && (
                <div
                  className="flex items-center gap-1 sm:gap-1.5 shrink-0"
                  title={`${product.colors.length} colours available`}
                >
                  {product.colors.slice(0, 3).map((c, idx) => {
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
                        onMouseEnter={() => {
                          setSelectedColor(c)
                          setColorIndex(idx)
                        }}
                        title={c}
                        aria-label={`Select ${c}`}
                        className={`h-3 w-3 sm:h-3.5 sm:w-3.5 rounded-full transition-all cursor-pointer p-0 shrink-0 ${
                          isCur ? 'scale-115 ring-1.5 ring-[#1c1713] ring-offset-1' : 'opacity-85 hover:opacity-100 hover:scale-115'
                        } ${meta.border ? 'border border-[#d9cdc4]' : ''}`}
                        style={{ backgroundColor: meta.hex }}
                      />
                    )
                  })}
                  {product.colors.length > 3 && (
                    <span className="text-[9px] sm:text-[10px] font-bold text-[#8a807a] shrink-0">
                      +{product.colors.length - 3}
                    </span>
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
