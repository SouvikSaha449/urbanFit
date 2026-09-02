import { useEffect, useState } from 'react'
import { useCurrency } from '../../contexts/CurrencyContext'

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
      // Show when scrolled down past 450px
      if (window.scrollY > 450) {
        setVisible(true)
      } else {
        setVisible(false)
        setSizePickerOpen(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!visible || !product) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-[990] lg:hidden bg-white/95 backdrop-blur-md border-t border-[#efe4dc] px-3 pt-3 pb-[env(safe-area-inset-bottom,8px)] shadow-2xl animate-in slide-in-from-bottom-5 duration-200">
      {/* Mini Size Selector Drawer if size not picked */}
      {sizePickerOpen && (
        <div className="mb-2.5 rounded-[14px] bg-[#fffaf7] p-2.5 border border-[#efe4dc] animate-in fade-in duration-150">
          <div className="flex items-center justify-between mb-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#8a807a]">
            <span>Select Size</span>
            <button
              type="button"
              onClick={() => setSizePickerOpen(false)}
              className="text-[#1c1713]"
            >
              ✕
            </button>
          </div>
          <div className="flex gap-1.5">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  onSelectSize(s)
                  setSizePickerOpen(false)
                }}
                className={`flex-1 py-1.5 rounded-[8px] border text-[10px] font-bold transition ${
                  selectedSize === s
                    ? 'border-[#1c1713] bg-[#1c1713] text-white'
                    : 'border-[#d9cdc4] bg-white text-[#1c1713]'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        {/* Product Thumbnail & Price */}
        <img
          src={product.image}
          alt={product.title}
          className="h-11 w-9 rounded-[8px] object-cover bg-[#f5f1ee] shrink-0"
        />

        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-[#1c1713] truncate">{product.title}</p>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-[#1c1713]">
              {formatPrice(product.price)}
            </span>
            <button
              type="button"
              onClick={() => setSizePickerOpen((v) => !v)}
              className="text-[9.5px] font-bold text-[#b0875a] underline underline-offset-2"
            >
              {selectedSize ? `Size ${selectedSize}` : 'Pick Size'}
            </button>
          </div>
        </div>

        {/* Add to Bag CTA */}
        <button
          type="button"
          disabled={soldOut}
          onClick={() => {
            if (!selectedSize) {
              setSizePickerOpen(true)
            } else {
              onAddToCart()
            }
          }}
          className={`h-11 px-5 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition cursor-pointer flex items-center justify-center gap-1.5 shrink-0 ${
            soldOut
              ? 'bg-[#d9cdc4] text-white cursor-not-allowed'
              : isAdded
                ? 'bg-[#3b724e] text-white'
                : 'bg-[#1c1713] text-white hover:bg-[#b0875a] shadow-md'
          }`}
        >
          <i className={`fa-solid ${isAdded ? 'fa-check' : 'fa-bag-shopping'} text-[10px]`} />
          <span>{soldOut ? 'Sold Out' : isAdded ? 'Added' : 'Add to Bag'}</span>
        </button>
      </div>
    </div>
  )
}
