const TRENDING_SEARCHES = [
  'Linen Shirts',
  'Sculpt Silk Dress',
  'Summit Sneaker',
  'City Core Hoodie',
  'Drift Overshirt',
]

export default function SearchSuggestions({
  recentSearches,
  onClearRecent,
  onSubmitSearch,
  onNavigateCollection,
}) {
  return (
    <div className="space-y-3 p-1">
      {/* Recent Searches */}
      {recentSearches.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#8a807a] flex items-center gap-1.5">
              <i className="fa-solid fa-clock-rotate-left text-[#8a807a]" />
              Recent
            </p>
            <button
              type="button"
              onClick={onClearRecent}
              className="text-[9px] font-bold uppercase tracking-wider text-[#8a807a] hover:text-[#a65f42] transition cursor-pointer"
            >
              Clear
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={(e) => onSubmitSearch(e, term)}
                className="flex items-center gap-1 rounded-full border border-[#efe4dc] bg-[#f7f2ee] px-3 py-1 text-[11px] font-semibold text-[#4d4541] hover:border-[#1c1713] hover:text-[#1c1713] transition cursor-pointer"
              >
                <i className="fa-solid fa-clock-rotate-left text-[8px] text-[#b0875a]" />
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Trending */}
      <div>
        <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#8a807a] flex items-center gap-1.5 mb-2">
          <i className="fa-solid fa-fire text-[#b0875a]" />
          Trending Searches
        </p>
        <div className="flex flex-wrap gap-1.5">
          {TRENDING_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={(e) => onSubmitSearch(e, term)}
              className="rounded-full border border-[#efe4dc] bg-[#fffaf7] px-3 py-1 text-[11px] font-semibold text-[#1c1713] hover:border-[#1c1713] hover:bg-[#1c1713] hover:text-white transition cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Collections */}
      <div className="border-t border-[#efe4dc] pt-2.5">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#8a807a] mb-2">Quick Collections</p>
        <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-[#1c1713]">
          <button
            type="button"
            onClick={() => onNavigateCollection('/products?group=women')}
            className="text-left p-2 rounded-[10px] hover:bg-[#f7f2ee] flex items-center justify-between cursor-pointer"
          >
            <span>Women's Edit</span>
            <span className="text-[#8a807a] text-[10px]">→</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateCollection('/products?group=men')}
            className="text-left p-2 rounded-[10px] hover:bg-[#f7f2ee] flex items-center justify-between cursor-pointer"
          >
            <span>Men's Edit</span>
            <span className="text-[#8a807a] text-[10px]">→</span>
          </button>
        </div>
      </div>
    </div>
  )
}
