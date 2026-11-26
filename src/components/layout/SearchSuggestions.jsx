const TRENDING_SEARCHES = [
  'Linen Shirts',
  'Sculpt Silk Dress',
  'Summit Sneaker',
  'City Core Hoodie',
  'Drift Overshirt',
]

const QUICK_COLLECTIONS = [
  { label: "Women's Edit", path: '/products?group=women', icon: 'fa-person-dress' },
  { label: "Men's Edit", path: '/products?group=men', icon: 'fa-person' },
  { label: 'New Arrivals', path: '/products', icon: 'fa-sparkles' },
  { label: 'Sale & Offers', path: '/products?discount=true', icon: 'fa-tag' },
]

export default function SearchSuggestions({
  recentSearches,
  onClearRecent,
  onSubmitSearch,
  onNavigateCollection,
}) {
  return (
    <div className="space-y-4 p-1 select-none">

      {recentSearches.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#8a807a] flex items-center gap-1.5">
              <i className="fa-solid fa-clock-rotate-left text-[#b0875a] text-[9px]" />
              <span>Recent Searches</span>
            </p>
            <button
              type="button"
              onClick={onClearRecent}
              className="text-[9.5px] font-bold uppercase tracking-wider text-[#8a807a] hover:text-[#a65f42] transition cursor-pointer"
            >
              Clear All
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={(e) => onSubmitSearch(e, term)}
                className="flex items-center gap-1.5 rounded-full border border-[#efe4dc] bg-[#f7f2ee] px-3 py-1.5 text-xs font-medium text-[#4d4541] hover:border-[#1c1713] hover:text-[#1c1713] hover:bg-white transition cursor-pointer shadow-2xs"
              >
                <i className="fa-solid fa-clock-rotate-left text-[8.5px] text-[#b0875a]" />
                <span>{term}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#8a807a] flex items-center gap-1.5 mb-2">
          <i className="fa-solid fa-fire text-[#b0875a] text-[10px]" />
          <span>Trending Searches</span>
        </p>
        <div className="flex flex-wrap gap-1.5">
          {TRENDING_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={(e) => onSubmitSearch(e, term)}
              className="rounded-full border border-[#efe4dc] bg-[#fffaf7] px-3.5 py-1.5 text-xs font-semibold text-[#1c1713] hover:border-[#1c1713] hover:bg-[#1c1713] hover:text-white transition-all cursor-pointer shadow-2xs"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-[#efe4dc] pt-3">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#8a807a] mb-2">
          Quick Collections
        </p>
        <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-[#1c1713]">
          {QUICK_COLLECTIONS.map((col) => (
            <button
              key={col.label}
              type="button"
              onClick={() => onNavigateCollection(col.path)}
              className="text-left px-3 py-2 rounded-xl bg-[#faf6f2] hover:bg-[#f2ece6] border border-[#efe4dc]/60 hover:border-[#d9cdc4] flex items-center justify-between transition cursor-pointer group"
            >
              <span className="flex items-center gap-2 truncate">
                <i className={`fa-solid ${col.icon} text-[11px] text-[#b0875a] shrink-0`} />
                <span className="truncate">{col.label}</span>
              </span>
              <span className="text-[#8a807a] group-hover:text-[#1c1713] group-hover:translate-x-0.5 transition-transform text-xs ml-1 shrink-0">
                →
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
