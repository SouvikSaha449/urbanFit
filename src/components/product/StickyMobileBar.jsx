import { useEffect, useState } from 'react'
import { useCurrency } from '@/contexts/CurrencyContext'
import WishlistButton from '@/components/ui/WishlistButton'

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

      setVisible(window.scrollY > 380)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!visible || !product) return null

  const handleMainActionClick = () => {
    if (soldOut) {
      const el = document.getElementById('notify-me-section')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
        const input = el.querySelector('input')
        if (input) input.focus()
      }
      return
    }
    if (!selectedSize) {
      setSizePickerOpen(true)
    } else {
      onAddToCart()
    }
  }

  const handleSelectSizeAndAdd = (size) => {
    onSelectSize(size)
    setSizePickerOpen(false)

    setTimeout(() => {
      onAddToCart()
    }, 60)
  }

  return (
    <>

      <div className="
        fixed z-[990] lg:hidden
        animate-in slide-in-from-bottom-3 duration-200
        bg-white/95 backdrop-blur-md
        border-t md:border border-[#efe4dc]
        md:rounded-[20px]
        px-3.5 pt-2.5 pb-[max(env(safe-area-inset-bottom),10px)] md:py-3
        shadow-[0_-8px_25px_rgba(28,23,19,0.08)] md:shadow-[0_12px_40px_rgba(28,23,19,0.18)]
        inset-x-0 bottom-0
        md:inset-x-auto md:bottom-4 md:left-1/2 md:-translate-x-1/2 md:w-[calc(100%-2.5rem)] md:max-w-md
      ">
        <div className="flex items-center gap-2">

          <WishlistButton
            product={product}
            variant="circle"
            size="md"
            className="!h-11 !w-11 shrink-0 !border-[#d9cdc4] !bg-white hover:!border-[#1c1713] !text-[#1c1713] shadow-2xs"
          />

          {!soldOut && (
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
          )}

          <button
            type="button"
            onClick={handleMainActionClick}
            className={`h-11 flex-1 px-4 rounded-full text-xs font-bold uppercase tracking-[0.1em] transition flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-98 ${
              soldOut
                ? 'bg-[#1c1713] text-white hover:bg-[#b0875a]'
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
              <>
                <i className="fa-regular fa-bell text-xs text-[#b0875a]" />
                <span>Notify When Available</span>
              </>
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

      {sizePickerOpen && (
        <div className="fixed inset-0 z-[1001] lg:hidden flex items-end justify-center">

          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
            onClick={() => setSizePickerOpen(false)}
            aria-hidden="true"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Select Size"
            className="relative w-full max-w-lg bg-white rounded-t-[28px] border-t border-[#efe4dc] p-5 shadow-2xl animate-in slide-in-from-bottom-6 duration-200 pb-[max(env(safe-area-inset-bottom),20px)]"
          >

            <div className="flex justify-center pb-2">
              <div className="h-1 w-10 rounded-full bg-[#d9cdc4]" />
            </div>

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
