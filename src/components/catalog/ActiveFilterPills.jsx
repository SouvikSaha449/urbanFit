import { useMemo } from 'react'
import { useCurrency } from '../../contexts/CurrencyContext'
import { getColorMeta } from '../../utils/colors'

const MAX_PRICE = 5000

const SORT_LABELS = {
  'low-to-high': 'Price: Low to High',
  'high-to-low': 'Price: High to Low',
  'rating': 'Highest Rated',
}

export default function ActiveFilterPills({ filters, setFilters, sortBy, setSortBy, onClearAll }) {
  const { formatPrice } = useCurrency()
  const pills = useMemo(() => {
    const list = []

    if (sortBy && sortBy !== 'featured') {
      list.push({
        key: 'sort',
        label: `Sort: ${SORT_LABELS[sortBy] || sortBy}`,
        clear: () => setSortBy && setSortBy('featured'),
      })
    }

    if (filters.minPrice > 0 || filters.maxPrice < MAX_PRICE) {
      const label = filters.minPrice > 0
        ? `${formatPrice(filters.minPrice)} – ${formatPrice(filters.maxPrice)}`
        : `Up to ${formatPrice(filters.maxPrice)}`
      list.push({
        key: 'price',
        label,
        clear: () => setFilters((f) => ({ ...f, minPrice: 0, maxPrice: MAX_PRICE }))
      })
    }

    if (filters.inStockOnly) {
      list.push({
        key: 'instock',
        label: 'In Stock Only',
        clear: () => setFilters((f) => ({ ...f, inStockOnly: false }))
      })
    }

    if (filters.minDiscount > 0) {
      list.push({
        key: 'discount',
        label: `${filters.minDiscount}% off or more`,
        clear: () => setFilters((f) => ({ ...f, minDiscount: 0 }))
      })
    }

    filters.sizes.forEach((s) => {
      list.push({
        key: `sz-${s}`,
        label: `Size ${s}`,
        clear: () => setFilters((f) => ({ ...f, sizes: f.sizes.filter((x) => x !== s) }))
      })
    })

    filters.colors.forEach((c) => {
      const meta = getColorMeta(c)
      list.push({
        key: `cl-${c}`,
        label: meta.label || c,
        colorHex: meta.hex,
        hasBorder: meta.border,
        clear: () => setFilters((f) => ({ ...f, colors: f.colors.filter((x) => x !== c) }))
      })
    })

    if (filters.category) {
      list.push({
        key: 'cat',
        label: filters.category.replaceAll('-', ' '),
        clear: () => setFilters((f) => ({ ...f, category: '' }))
      })
    }

    return list
  }, [filters, setFilters, formatPrice, sortBy, setSortBy])

  if (pills.length === 0) return null

  return (
    <div className="mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar flex-nowrap sm:flex-wrap -mx-4 px-4 sm:mx-0 sm:px-0 py-1">
      {pills.map(({ key, label, clear, colorHex, hasBorder }) => (
        <span
          key={key}
          className="group/chip shrink-0 inline-flex items-center gap-2 rounded-full border border-[#e8ded5] bg-[#faf7f4] pl-3 pr-1.5 py-1.5 text-[11px] font-sans font-medium text-[#1c1713] tracking-[0.02em] shadow-[0_1px_2px_rgba(28,23,19,0.04)] hover:border-[#b0875a]/70 transition-all duration-150"
        >
          {colorHex && (
            <span
              className={`h-2.5 w-2.5 rounded-full shrink-0 shadow-2xs ${hasBorder ? 'border border-[#d9cdc4]' : 'ring-1 ring-black/5'}`}
              style={{ backgroundColor: colorHex }}
              aria-hidden="true"
            />
          )}
          <span className="capitalize">{label}</span>
          <button
            type="button"
            onClick={clear}
            aria-label={`Remove ${label} filter`}
            className="flex h-4 w-4 items-center justify-center rounded-full text-[#8a807a] hover:bg-[#1c1713] hover:text-white transition-all duration-150 cursor-pointer"
          >
            <i className="fa-solid fa-xmark text-[9px]" />
          </button>
        </span>
      ))}

      {pills.length > 1 && onClearAll && (
        <button
          type="button"
          onClick={onClearAll}
          className="shrink-0 text-[11px] font-sans font-semibold text-[#8a807a] hover:text-[#1c1713] underline underline-offset-4 px-2 py-1 transition cursor-pointer"
        >
          Clear all
        </button>
      )}
    </div>
  )
}
