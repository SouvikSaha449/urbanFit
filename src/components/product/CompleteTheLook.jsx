import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../contexts/CartContext'
import { useToast } from '../../contexts/ToastContext'
import { useCurrency } from '../../contexts/CurrencyContext'

const DEFAULT_SIZES = ['XS', 'S', 'M', 'L', 'XL']

export default function CompleteTheLook({ currentProduct, allProducts = [] }) {
  const { addToCart } = useCart()
  const { addToast } = useToast()
  const { formatPrice } = useCurrency()
  const [addedBundle, setAddedBundle] = useState(false)
  const [selectedSizes, setSelectedSizes] = useState({})

  // Curate 2 complementary pieces
  const pairings = allProducts
    .filter((p) => p.id !== currentProduct.id && (p.group === currentProduct.group || p.category !== currentProduct.category))
    .slice(0, 2)

  if (pairings.length === 0) return null

  const bundleItems = [currentProduct, ...pairings]
  const fullPrice = bundleItems.reduce((s, i) => s + i.price, 0)
  const bundleDiscount = Math.round(fullPrice * 0.15) // 15% bundle discount
  const bundlePrice = fullPrice - bundleDiscount

  function handleSizeSelect(productId, size) {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }))
  }

  function handleAddFullBundle() {
    bundleItems.forEach((item) => {
      addToCart({
        ...item,
        selectedSize: selectedSizes[item.id] || 'M',
        selectedColor: item.colors?.[0] || 'Default',
      })
    })
    setAddedBundle(true)
    addToast({
      message: `Complete Look (3 pieces) added with 15% discount!`,
      type: 'success',
      action: { label: 'View Bag', href: '/cart' },
    })
    setTimeout(() => setAddedBundle(false), 2000)
  }

  return (
    <section className="mt-14 sm:mt-16 max-w-6xl mx-auto">
      <div className="rounded-[24px] border border-[#efe4dc] bg-[#fffaf7] p-6 sm:p-8 lg:p-10 shadow-2xs">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#efe4dc] pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f7eee7] text-[#b0875a] text-[10px]">
                <i className="fa-solid fa-wand-magic-sparkles" />
              </span>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">
                Curated Styling
              </p>
            </div>
            <h3 className="mt-1 text-xl sm:text-2xl font-extrabold uppercase tracking-[0.08em] text-[#1c1713]">
              Complete The Look
            </h3>
          </div>
          <span className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full bg-[#f2f8f4] text-[#3b724e] border border-[#3b724e]/20 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3b724e] animate-pulse" />
            Save 15% as a Bundle
          </span>
        </div>

        {/* Product Items Deck with Plus Connectors (Alo Yoga / Zara Benchmark) */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-4 lg:gap-6">
          {bundleItems.map((item, idx) => {
            const chosenSize = selectedSizes[item.id] || 'M'

            return (
              <div key={item.id} className="flex flex-col md:flex-row items-center w-full md:w-auto">
                {/* Product Card */}
                <div className="w-full max-w-[280px] sm:max-w-[290px] md:w-[240px] lg:w-[260px] rounded-[20px] bg-white p-3.5 border border-[#efe4dc] transition-all hover:border-[#b0875a] hover:shadow-md flex flex-col">
                  {/* Portrait Image Frame */}
                  <Link
                    to={`/product/${item.id}`}
                    className="relative block h-56 sm:h-64 md:h-56 lg:h-64 w-full rounded-[14px] bg-[#f5f1ee] overflow-hidden aspect-[3/4]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-[center_top] transition-transform duration-500 hover:scale-105"
                    />
                    {idx === 0 ? (
                      <span className="absolute left-2 top-2 rounded-full bg-[#1c1713] px-2.5 py-1 text-[8px] font-bold text-white uppercase tracking-wider shadow-md">
                        Current Item
                      </span>
                    ) : (
                      <span className="absolute left-2 top-2 rounded-full bg-white/90 backdrop-blur-xs px-2 py-0.5 text-[8px] font-bold text-[#1c1713] uppercase tracking-wider shadow-xs border border-[#efe4dc]">
                        Outfit Match
                      </span>
                    )}
                  </Link>

                  {/* Info */}
                  <div className="mt-3 space-y-1 text-left flex-1 flex flex-col">
                    <p className="text-[9px] font-bold uppercase tracking-wider text-[#8a807a]">
                      {item.category?.replaceAll('-', ' ')}
                    </p>
                    <Link
                      to={`/product/${item.id}`}
                      className="text-xs font-bold text-[#1c1713] hover:text-[#b0875a] transition truncate block"
                      title={item.title}
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs font-extrabold text-[#1c1713] pt-0.5">
                      {formatPrice(item.price)}
                    </p>

                    {/* Quick Size Pills */}
                    <div className="pt-2 mt-auto border-t border-[#efe4dc]/70">
                      <p className="text-[8px] font-bold uppercase tracking-wider text-[#8a807a] mb-1.5">
                        Size: <span className="text-[#1c1713]">{chosenSize}</span>
                      </p>
                      <div className="flex gap-1 overflow-x-auto pb-0.5">
                        {(Array.isArray(item.sizes) && item.sizes.length > 0
                          ? item.sizes
                          : item.category?.includes('shoes')
                            ? (item.group === 'women' ? ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'] : ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'])
                            : DEFAULT_SIZES
                        ).map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => handleSizeSelect(item.id, sz)}
                            className={`h-6 min-w-7 px-1.5 rounded-full border text-[8.5px] font-bold uppercase transition cursor-pointer flex items-center justify-center shrink-0 ${
                              chosenSize === sz
                                ? 'border-[#1c1713] bg-[#1c1713] text-white shadow-xs'
                                : 'border-[#d9cdc4] bg-[#fffaf7] text-[#4d4541] hover:border-[#b0875a]'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Plus (+) Connector between cards (hidden on last item and on mobile) */}
                {idx < bundleItems.length - 1 && (
                  <div className="my-2 md:my-0 md:mx-2 lg:mx-3 flex items-center justify-center">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#efe4dc] text-[#b0875a] text-xs font-extrabold shadow-2xs">
                      +
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Bundle CTA Summary Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#efe4dc] pt-6 max-w-4xl mx-auto">
          <div className="text-center sm:text-left">
            <div className="flex items-baseline justify-center sm:justify-start gap-2">
              <span className="text-xl sm:text-2xl font-extrabold text-[#1c1713]">
                {formatPrice(bundlePrice)}
              </span>
              <span className="text-xs text-[#8a807a] line-through">
                {formatPrice(fullPrice)}
              </span>
              <span className="text-xs font-bold text-[#3b724e] bg-[#f2f8f4] px-2.5 py-0.5 rounded-full border border-[#3b724e]/20">
                Save {formatPrice(bundleDiscount)}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#8a807a]">
              3 curated essentials · 15% bundled savings applied
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddFullBundle}
            className={`w-full sm:w-auto px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[0.14em] transition cursor-pointer flex items-center justify-center gap-2.5 shadow-md ${
              addedBundle
                ? 'bg-[#3b724e] text-white'
                : 'bg-[#1c1713] text-white hover:bg-[#b0875a]'
            }`}
          >
            <i className={`fa-solid ${addedBundle ? 'fa-check' : 'fa-wand-magic-sparkles'} text-xs`} />
            <span>{addedBundle ? 'Bundle Added to Bag' : 'Add Complete Look to Bag'}</span>
          </button>
        </div>
      </div>
    </section>
  )
}
