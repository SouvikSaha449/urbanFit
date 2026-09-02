import DropdownMenu from '../ui/DropdownMenu'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured Edit', icon: 'fa-sparkles' },
  { value: 'low-to-high', label: 'Price: Low to High', icon: 'fa-arrow-down-1-9' },
  { value: 'high-to-low', label: 'Price: High to Low', icon: 'fa-arrow-up-9-1' },
  { value: 'rating', label: 'Highest Rated', icon: 'fa-star' },
]

export default function CatalogTopBar({
  count,
  sortBy = 'featured',
  setSortBy,
  hasFilters,
  onClearFilters,
  onOpenMobileFilters,
  filterCount,
  gridMode = 'standard',
  setGridMode,
}) {
  const currentSortObj = SORT_OPTIONS.find((s) => s.value === sortBy) || SORT_OPTIONS[0]

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-y border-[#efe4dc]/80 py-3 sm:py-3.5">
      {/* Left: Mobile/Tablet Filters CTA & Item Count */}
      <div className="flex items-center gap-3.5">
        <button
          type="button"
          onClick={onOpenMobileFilters}
          className="inline-flex items-center gap-2 rounded-full border border-[#1c1713] bg-[#1c1713] px-3.5 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#b0875a] hover:border-[#b0875a] shadow-2xs lg:hidden cursor-pointer"
        >
          <i className="fa-solid fa-sliders text-[10px] text-[#b0875a]" />
          <span>Filters</span>
          {filterCount > 0 && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[9px] font-extrabold text-[#1c1713]">
              {filterCount}
            </span>
          )}
        </button>

        <p className="text-xs sm:text-[13px] font-semibold text-[#5d534f]">
          Showing <strong className="text-[#1c1713]">{count}</strong> {count === 1 ? 'piece' : 'pieces'}
        </p>
      </div>

      {/* Right: Grid Switcher + Filter Clear + Compound Dropdown Sort Selector */}
      <div className="flex items-center gap-2.5 sm:gap-3.5">
        {/* Grid Layout Switcher */}
        {setGridMode && (
          <div className="flex items-center rounded-full bg-white border border-[#d9cdc4] p-0.5 shadow-2xs">
            <button
              type="button"
              onClick={() => setGridMode('standard')}
              title="Standard Grid"
              aria-label="Standard Grid"
              className={`flex h-7 w-7 items-center justify-center rounded-full transition cursor-pointer ${
                gridMode === 'standard'
                  ? 'bg-[#1c1713] text-white shadow-2xs'
                  : 'text-[#8a807a] hover:text-[#1c1713]'
              }`}
            >
              <i className="fa-solid fa-table-cells text-xs" />
            </button>
            <button
              type="button"
              onClick={() => setGridMode('large')}
              title="Large Editorial Cards"
              aria-label="Large Editorial Cards"
              className={`flex h-7 w-7 items-center justify-center rounded-full transition cursor-pointer ${
                gridMode === 'large'
                  ? 'bg-[#1c1713] text-white shadow-2xs'
                  : 'text-[#8a807a] hover:text-[#1c1713]'
              }`}
            >
              <i className="fa-solid fa-table-cells-large text-xs" />
            </button>
          </div>
        )}

        {hasFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-[#8a807a] underline underline-offset-4 hover:text-[#1c1713] cursor-pointer"
          >
            Clear all
          </button>
        )}

        {/* Compound DropdownMenu for Sorting */}
        <DropdownMenu>
          <DropdownMenu.Trigger className="rounded-full border border-[#d9cdc4] bg-white py-1.5 pl-3.5 pr-3 text-[11px] sm:text-xs font-bold text-[#1c1713] shadow-2xs hover:border-[#b0875a] flex items-center gap-2">
            <span>Sort: {currentSortObj.label}</span>
            <i className="fa-solid fa-chevron-down text-[9px] text-[#8a807a]" />
          </DropdownMenu.Trigger>

          <DropdownMenu.Content align="right" width="w-48">
            <DropdownMenu.Header>Sort Products</DropdownMenu.Header>
            {SORT_OPTIONS.map((opt) => (
              <DropdownMenu.Item
                key={opt.value}
                icon={opt.icon}
                active={sortBy === opt.value}
                onSelect={() => setSortBy(opt.value)}
              >
                {opt.label}
              </DropdownMenu.Item>
            ))}
          </DropdownMenu.Content>
        </DropdownMenu>
      </div>
    </div>
  )
}
