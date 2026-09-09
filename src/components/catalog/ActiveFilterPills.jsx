import { useMemo } from 'react'
import { useCurrency } from '../../contexts/CurrencyContext'

const MAX_PRICE = 5000

export default function ActiveFilterPills({ filters, setFilters }) {
  const { formatPrice } = useCurrency()
  const pills = useMemo(() => {
    const list = []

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
        label: `${filters.minDiscount}% Off or more`,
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
      list.push({
        key: `cl-${c}`,
        label: c,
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
  }, [filters, setFilters, formatPrice])

  if (pills.length === 0) return null

  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {pills.map(({ key, label, clear }) => (
        <span
          key={key}
          className="flex items-center gap-1.5 rounded-full border border-[#d9cdc4] bg-white px-3 py-1.5 text-[11px] font-semibold capitalize text-[#1c1713]"
        >
          {label}
          <button
            type="button"
            onClick={clear}
            aria-label={`Remove ${label} filter`}
            className="ml-0.5 text-[#8a807a] hover:text-[#1c1713] cursor-pointer"
          >
            <i className="fa-solid fa-xmark text-[10px]" />
          </button>
        </span>
      ))}
    </div>
  )
}
