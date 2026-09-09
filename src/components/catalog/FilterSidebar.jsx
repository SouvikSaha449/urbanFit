import { memo } from 'react'
import { getColorMeta } from '../../utils/colors'
import { useCurrency } from '../../contexts/CurrencyContext'

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL']
const DISCOUNT_OPTIONS = [
  { label: 'All Items', value: 0 },
  { label: '10% and above', value: 10 },
  { label: '20% and above', value: 20 },
  { label: '30% and above', value: 30 },
]

const MAX_PRICE_INR = 5000

const FilterSidebar = memo(function FilterSidebar({
  allProducts = [],
  filters,
  setFilters,
  categoryFilter,
}) {
  const { convertPrice, formatPrice } = useCurrency()
  const categoryOptions = [
    ...new Set(
      Array.isArray(categoryFilter)
        ? categoryFilter
        : categoryFilter
          ? [categoryFilter]
          : allProducts.map((p) => p.category)
    ),
  ].sort()

  const allColors = [
    ...new Set(allProducts.flatMap((p) => p.colors ?? [])),
  ].sort()

  function toggleSize(size) {
    setFilters((f) => ({
      ...f,
      sizes: f.sizes.includes(size)
        ? f.sizes.filter((s) => s !== size)
        : [...f.sizes, size],
    }))
  }

  function toggleColor(color) {
    setFilters((f) => ({
      ...f,
      colors: f.colors.includes(color)
        ? f.colors.filter((c) => c !== color)
        : [...f.colors, color],
    }))
  }

  const label = (text) => (
    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a] mb-3">
      {text}
    </p>
  )

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* 1. In-Stock Switch */}
      <div className="rounded-[16px] border border-[#efe4dc] bg-[#fffaf7] p-3.5">
        <label className="flex items-center justify-between text-xs font-bold text-[#1c1713] cursor-pointer">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#3b724e]" />
            In-Stock Only
          </span>
          <input
            type="checkbox"
            checked={Boolean(filters.inStockOnly)}
            onChange={(e) =>
              setFilters((f) => ({ ...f, inStockOnly: e.target.checked }))
            }
            className="accent-[#1c1713] h-4 w-4 rounded cursor-pointer"
          />
        </label>
      </div>

      {/* 2. Price Range */}
      <div>
        {label('Price Range')}
        <div className="space-y-3">
          {/* Track with filled portion */}
          <div className="relative h-1.5 rounded-full bg-[#efe4dc]">
            <div
              className="absolute h-full rounded-full bg-[#b0875a]"
              style={{
                left: '0%',
                right: `${100 - (filters.maxPrice / MAX_PRICE_INR) * 100}%`,
              }}
            />
          </div>

          {/* Price labels */}
          <div className="flex items-center justify-between text-xs font-bold text-[#1c1713]">
            <span>{formatPrice(0)}</span>
            <span>{formatPrice(filters.maxPrice)}</span>
          </div>

          {/* Single slider for max price */}
          <input
            type="range"
            min={0}
            max={MAX_PRICE_INR}
            step={250}
            value={filters.maxPrice}
            onChange={(e) =>
              setFilters((f) => ({ ...f, minPrice: 0, maxPrice: Number(e.target.value) }))
            }
            className="accent-[#1c1713] w-full cursor-pointer h-1.5 bg-[#efe4dc] rounded-lg"
          />
        </div>
      </div>

      <div className="h-px bg-[#efe4dc]" />

      {/* 3. Sizes */}
      <div>
        {label('Sizes')}
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((size) => {
            const active = filters.sizes?.includes(size)
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className={`h-9 min-w-10 rounded-full border text-xs font-bold uppercase transition cursor-pointer flex items-center justify-center px-2.5 ${
                  active
                    ? 'border-[#1c1713] bg-[#1c1713] text-white shadow-xs'
                    : 'border-[#d9cdc4] bg-[#fffaf7] text-[#4d4541] hover:border-[#b0875a]'
                }`}
              >
                {size}
              </button>
            )
          })}
        </div>
      </div>

      <div className="h-px bg-[#efe4dc]" />

      {/* 4. Colors */}
      <div>
        {label('Colours')}
        <div className="flex flex-wrap gap-2.5">
          {allColors.map((color) => {
            const active = filters.colors?.includes(color)
            const meta = getColorMeta(color)

            return (
              <button
                key={color}
                type="button"
                onClick={() => toggleColor(color)}
                title={color}
                aria-label={`Filter by ${color}`}
                className={`relative h-7 w-7 rounded-full transition-transform cursor-pointer shadow-xs ${
                  active
                    ? 'scale-110 ring-2 ring-[#1c1713] ring-offset-2'
                    : 'hover:scale-105'
                } ${meta.border ? 'border border-[#d9cdc4]' : ''}`}
                style={{ backgroundColor: meta.hex }}
              >
                {active && (
                  <span
                    className={`absolute inset-0 flex items-center justify-center text-[10px] ${
                      ['White', 'Off White', 'Cream', 'Ecru', 'Beige'].includes(color)
                        ? 'text-[#1c1713]'
                        : 'text-white'
                    }`}
                  >
                    ✓
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div className="h-px bg-[#efe4dc]" />

      {/* 5. Discount Filter */}
      <div>
        {label('Minimum Discount')}
        <div className="space-y-1.5">
          {DISCOUNT_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 text-xs text-[#5d534f] hover:text-[#1c1713] cursor-pointer"
            >
              <input
                type="radio"
                name="discountFilter"
                checked={(filters.minDiscount ?? 0) === opt.value}
                onChange={() =>
                  setFilters((f) => ({ ...f, minDiscount: opt.value }))
                }
                className="accent-[#1c1713] h-3.5 w-3.5"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
})

export default FilterSidebar
