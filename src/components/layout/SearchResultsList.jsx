import Image from 'next/image'

export default function SearchResultsList({
  query,
  suggestions,
  onSelectProduct,
  onSubmitSearch,
}) {
  if (suggestions.length === 0) {
    return (
      <button
        type="submit"
        onClick={onSubmitSearch}
        className="w-full rounded-[10px] p-3 text-left text-xs text-[#4d4541] hover:bg-[#f7f2ee] cursor-pointer"
      >
        Search for "{query.trim()}" in all apparel →
      </button>
    )
  }

  return (
    <div className="space-y-1">
      <p className="px-2 py-1 text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#8a807a]">
        {suggestions.length} result{suggestions.length !== 1 ? 's' : ''} for "{query.trim()}"
      </p>
      {suggestions.map((product) => (
        <button
          key={product.id}
          type="button"
          onClick={() => onSelectProduct(product)}
          className="flex w-full items-center gap-3 rounded-[12px] p-2 text-left hover:bg-[#f7f2ee] transition cursor-pointer"
        >
          <Image
            src={product.image}
            alt=""
            width={36}
            height={44}
            className="h-11 w-9 rounded-[8px] object-cover object-[center_top] bg-[#f5f1ee] shrink-0"
          />
          <div className="min-w-0 flex-1">
            <span className="block truncate text-xs font-bold text-[#1c1713]">{product.title}</span>
            <span className="block text-[10px] uppercase tracking-[0.12em] text-[#8a807a]">
              {product.category.replaceAll('-', ' ')} · ₹{product.price.toLocaleString('en-IN')}
            </span>
          </div>
          <span className="text-[10px] font-bold text-[#b0875a]">View →</span>
        </button>
      ))}
      <button
        type="submit"
        onClick={onSubmitSearch}
        className="w-full rounded-[10px] p-2.5 text-left text-[11px] font-bold text-[#b0875a] hover:bg-[#f7f2ee] cursor-pointer flex items-center gap-2"
      >
        <i className="fa-solid fa-magnifying-glass text-[9px]" />
        See all results for "{query.trim()}" →
      </button>
    </div>
  )
}
