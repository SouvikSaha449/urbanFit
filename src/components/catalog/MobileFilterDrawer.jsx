import FilterSidebar from './FilterSidebar'
import { MAX_PRICE } from './filterUtils'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured Edit', icon: 'fa-sparkles' },
  { value: 'low-to-high', label: 'Price: Low to High', icon: 'fa-arrow-down-1-9' },
  { value: 'high-to-low', label: 'Price: High to Low', icon: 'fa-arrow-up-9-1' },
  { value: 'rating', label: 'Highest Rated', icon: 'fa-star' },
]

export default function MobileFilterDrawer({
  isOpen,
  onClose,
  allProducts,
  filters,
  setFilters,
  categoryFilter,
  sortBy = 'featured',
  setSortBy,
}) {
  if (!isOpen) return null

  const hasActiveFilters =
    filters.maxPrice < MAX_PRICE ||
    filters.minPrice > 0 ||
    filters.sizes.length > 0 ||
    filters.colors.length > 0 ||
    filters.minDiscount > 0 ||
    filters.inStockOnly ||
    sortBy !== 'featured'

  function handleClearAll() {
    setFilters((f) => ({
      ...f,
      minPrice: 0,
      maxPrice: MAX_PRICE,
      sizes: [],
      colors: [],
      minDiscount: 0,
      inStockOnly: false,
    }))
    setSortBy?.('featured')
  }

  return (
    <>
      {/* Backdrop — blocks interaction with background */}
      <div
        className="fixed inset-0 z-[1001] bg-black/60 backdrop-blur-sm touch-none"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Full-screen drawer */}
      <div className="fixed inset-0 z-[1002] flex flex-col bg-white">

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-[#efe4dc] shrink-0">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1c1713]">Filter & Sort</p>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#efe4dc] text-[#8a807a] hover:text-[#1c1713] cursor-pointer transition"
          >
            <i className="fa-solid fa-xmark text-sm" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-5 space-y-6">

          {/* Sort By section */}
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#8a807a] mb-3">Sort By</p>
            <div className="space-y-2">
              {SORT_OPTIONS.map((opt) => {
                const isActive = sortBy === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSortBy?.(isActive ? 'featured' : opt.value)}
                    className={`w-full flex items-center gap-3 rounded-[12px] px-4 py-3 text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? 'bg-[#1c1713] text-white'
                        : 'bg-[#f7f3f0] text-[#4d4541] hover:bg-[#f0e9e3]'
                    }`}
                  >
                    <i className={`fa-solid ${opt.icon} text-[11px] ${isActive ? 'text-[#b0875a]' : 'text-[#8a807a]'}`} />
                    <span className="flex-1 text-left">{opt.label}</span>
                    {isActive && <i className="fa-solid fa-check text-[10px] text-[#b0875a]" />}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#efe4dc]" />

          {/* Filters */}
          <FilterSidebar
            allProducts={allProducts}
            filters={filters}
            setFilters={setFilters}
            categoryFilter={categoryFilter}
            onClose={onClose}
          />
        </div>

        {/* Sticky footer */}
        <div className="shrink-0 border-t border-[#efe4dc] bg-white px-6 py-4 flex items-center gap-3">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearAll}
              className="flex-1 rounded-full border border-[#d9cdc4] bg-white py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#5d534f] hover:border-[#1c1713] hover:text-[#1c1713] transition cursor-pointer"
            >
              Clear All
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full bg-[#1c1713] py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition cursor-pointer shadow-sm"
          >
            Apply
          </button>
        </div>
      </div>
    </>
  )
}
