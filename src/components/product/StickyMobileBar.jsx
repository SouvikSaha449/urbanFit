import { useEffect, useState } from 'react'
import { useCurrency } from '../../contexts/CurrencyContext'
import WishlistButton from '../ui/WishlistButton'

export default function StickyMobileBar({
  product,
  selectedSize,
  onSelectSize,
  onAddToCart,
  sizes = ['XS', 'S', 'M', 'L', 'XL'],
  soldOut = false,
  isAdded = false,
}) {
  const { formatPrice } = useCurrency()
  const [visible, setVisible] = useState(false)
  const [sizePickerOpen, setSizePickerOpen] = useState(false)

  useEffect(() => {
    function handleScroll() {
      // Reveal sticky action bar once user scrolls down past hero fold (~380px)
      setVisible(window.scrollY > 380)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!visible || !product) return null

  const handleMainActionClick = () => {
    if (soldOut) return
    if (!selectedSize) {
      setSizePickerOpen(true)
    } else {
      onAddToCart()
    }
  }

  const handleSelectSizeAndAdd = (size) => {
    onSelectSize(size)
    setSizePickerOpen(false)
    // Small timeout so state propagates then triggers add
    setTimeout(() => {
      onAddToCart()
    }, 60)
  }

  return (
    <>
      {/* 1. Sleek Modern Action Dock */}
      <div className="fixed inset-x-0 bottom-0 z-[990] lg:hidden bg-white/95 backdrop-blur-md border-t border-[#efe4dc] px-3.5 pt-2.5 pb-[max(env(safe-area-inset-bottom),10px)] shadow-[0_-8px_25px_rgba(28,23,19,0.08)] animate-in slide-in-from-bottom-3 duration-200">
        <div className="flex items-center gap-2 max-w-lg mx-auto">
          {/* Wishlist Heart Icon Button */}
          <WishlistButton
            product={product}
            variant="circle"
            size="md"
            className="!h-11 !w-11 shrink-0 !border-[#d9cdc4] !bg-white hover:!border-[#1c1713] !text-[#1c1713] shadow-2xs"
          />

          {/* Size Pill Trigger */}
          <button
            type="button"
            onClick={() => setSizePickerOpen(true)}
            aria-label={selectedSize ? `Selected size ${selectedSize}. Change size` : 'Select size'}
            className={`h-11 px-3.5 rounded-full border text-xs font-bold transition flex items-center justify-center gap-1.5 shrink-0 cursor-pointer shadow-2xs active:scale-95 ${
              selectedSize
                ? 'border-[#1c1713] bg-[#1c1713] text-white'
                : 'border-[#d9cdc4] bg-white text-[#1c1713] hover:border-[#1c1713]'
            }`}
          >
            <span className="tracking-wider">{selectedSize ? `Size: ${selectedSize}` : 'Size'}</span>
            <i className={`fa-solid fa-chevron-up text-[9px] transition-transform ${selectedSize ? 'text-[#b0875a]' : 'text-[#8a807a]'}`} />
          </button>

          {/* Primary Action Button: Add to Bag + Price */}
          <button
            type="button"
            disabled={soldOut}
            onClick={handleMainActionClick}
            className={`h-11 flex-1 px-4 rounded-full text-xs font-bold uppercase tracking-[0.1em] transition flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-98 ${
              soldOut
                ? 'bg-[#d9cdc4] text-white cursor-not-allowed'
                : isAdded
                  ? 'bg-[#2e7d32] text-white'
                  : 'bg-[#1c1713] text-white hover:bg-[#b0875a]'
            }`}
          >
            {isAdded ? (
              <>
                <i className="fa-solid fa-check text-xs" />
                <span>Added to Bag!</span>
              </>
            ) : soldOut ? (
              <span>Sold Out</span>
            ) : (
              <>
                <i className="fa-solid fa-bag-shopping text-xs text-[#b0875a]" />
                <span className="truncate">
                  Add to Bag · {formatPrice(product.price)}
                </span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 2. Elevated Size Selection Bottom Sheet */}
      {sizePickerOpen && (
        <div className="fixed inset-0 z-[1001] lg:hidden flex items-end justify-center">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
            onClick={() => setSizePickerOpen(false)}
            aria-hidden="true"
          />

          {/* Bottom Sheet Surface */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Select Size"
            className="relative w-full max-w-lg bg-white rounded-t-[28px] border-t border-[#efe4dc] p-5 shadow-2xl animate-in slide-in-from-bottom-6 duration-200 pb-[max(env(safe-area-inset-bottom),20px)]"
          >
            {/* Pull Handle */}
            <div className="flex justify-center pb-2">
              <div className="h-1 w-10 rounded-full bg-[#d9cdc4]" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#efe4dc] pb-3 mb-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">
                  Step 1 of 2
                </p>
                <h3 className="text-base font-bold uppercase tracking-[0.08em] text-[#1c1713] mt-0.5">
                  Select Your Size
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSizePickerOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#efe4dc] text-[#8a807a] hover:text-[#1c1713] transition cursor-pointer"
                aria-label="Close size selector"
              >
                ✕
              </button>
            </div>

            {/* Size Chips Grid */}
            <div className="grid grid-cols-5 gap-2 mb-4">
              {sizes.map((s) => {
                const isSelected = selectedSize === s
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onSelectSize(s)}
                    className={`h-12 rounded-[14px] border text-xs font-bold transition flex items-center justify-center cursor-pointer active:scale-95 ${
                      isSelected
                        ? 'border-[#1c1713] bg-[#1c1713] text-white shadow-xs'
                        : 'border-[#d9cdc4] bg-[#fffaf7] text-[#1c1713] hover:border-[#b0875a]'
                    }`}
                  >
                    {s}
                  </button>
                )
              })}
            </div>

            {/* Quick Confirm Button */}
            <button
              type="button"
              disabled={!selectedSize || soldOut}
              onClick={() => {
                if (selectedSize) {
                  setSizePickerOpen(false)
                  onAddToCart()
                }
              }}
              className={`w-full h-12 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                !selectedSize || soldOut
                  ? 'bg-[#d9cdc4] text-white cursor-not-allowed'
                  : 'bg-[#1c1713] text-white hover:bg-[#b0875a]'
              }`}
            >
              <i className="fa-solid fa-bag-shopping text-xs" />
              <span>
                {selectedSize
                  ? `Add Size ${selectedSize} to Bag · ${formatPrice(product.price)}`
                  : 'Please Choose a Size'}
              </span>
            </button>
          </div>
        </div>
      )}
    </>
  )
}
