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
    <div className="mb-0 sm:mb-5 flex items-center justify-between gap-3 border-b sm:border-y border-[#efe4dc]/80 py-2 sm:py-3.5">
      {/* Left: Mobile/Tablet Filters CTA & Item Count */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileFilters}
          className="group inline-flex items-center gap-2 rounded-full border border-[#1c1713] bg-[#1c1713] px-3.5 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#b0875a] hover:border-[#b0875a] shadow-2xs md:hidden cursor-pointer"
        >
          <i className="fa-solid fa-sliders text-[10px] text-[#b0875a] group-hover:text-white transition-colors duration-200" />
          <span>Filter & Sort</span>
          {filterCount > 0 && (
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#b0875a] px-1 text-[10px] font-sans font-bold leading-none text-white tabular-nums group-hover:bg-[#1c1713] transition-colors duration-200 shadow-2xs">
              <span className="inline-block relative translate-x-[1px]">
                {filterCount}
              </span>
            </span>
          )}
        </button>

        <p className="text-xs sm:text-[13px] font-semibold text-[#5d534f]">
          <strong className="text-[#1c1713]">{count}</strong> {count === 1 ? 'piece' : 'pieces'}
        </p>
      </div>

      {/* Right: Grid Switcher (desktop only) + Filter Clear + Sort */}
      <div className="flex items-center gap-2.5 sm:gap-3.5">
        {/* Grid Layout Switcher — hidden on mobile */}
        {setGridMode && (
          <div className="hidden sm:flex items-center rounded-full bg-white border border-[#d9cdc4] p-0.5 shadow-2xs">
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
            className="hidden sm:block text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-[#8a807a] underline underline-offset-4 hover:text-[#1c1713] cursor-pointer"
          >
            Clear all
          </button>
        )}

        {/* Sort Dropdown — desktop only, sort is inside drawer on mobile */}
        <div className="hidden sm:block">
          <DropdownMenu>
            <DropdownMenu.Trigger className="group rounded-full border border-[#d9cdc4] bg-white py-1.5 px-3 text-[11px] sm:text-xs font-bold text-[#1c1713] shadow-2xs hover:border-[#b0875a] hover:shadow-sm flex items-center gap-1.5 transition-all duration-200">
              <i className={`fa-solid ${currentSortObj.icon} text-[10px] text-[#b0875a]`} />
              <span className="hidden sm:inline text-[#8a807a] font-semibold">Sort:</span>
              <span className="hidden sm:inline">{currentSortObj.label}</span>
              <i className="fa-solid fa-chevron-down text-[9px] text-[#8a807a] transition-transform duration-200 group-aria-expanded:rotate-180" />
            </DropdownMenu.Trigger>

            <DropdownMenu.Content align="right" width="w-52">
              <DropdownMenu.Header>Sort Products</DropdownMenu.Header>
              {SORT_OPTIONS.map((opt) => (
                <DropdownMenu.Item
                  key={opt.value}
                  icon={opt.icon}
                  active={sortBy === opt.value}
                  onSelect={() => setSortBy(sortBy === opt.value ? 'featured' : opt.value)}
                >
                  {opt.label}
                </DropdownMenu.Item>
              ))}
            </DropdownMenu.Content>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}
