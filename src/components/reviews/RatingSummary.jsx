import StarRating from '../ui/StarRating'

// Left-panel luxury rating summary: big score, recommendation callout, star filters, and sizing spectrum.
export default function RatingSummary({
  avgRating,
  totalCount,
  counts,
  recommendPct = 95,
  fitBreakdown,
  widthBreakdown,
  isFootwear = false,
  onWriteReview,
  onStarFilter,
  activeStarFilter,
}) {
  const dominantFit = fitBreakdown?.dominant || 'True to Size'
  const dominantFitPct = fitBreakdown?.dominantPct || 90

  const dominantWidth = widthBreakdown?.dominant || 'Standard Width'
  const dominantWidthPct = widthBreakdown?.dominantPct || 90

  return (
    <div className="rounded-[24px] border border-[#efe4dc] bg-[#fffaf7] p-5 sm:p-6 shadow-2xs space-y-5">
      {/* 1. Overall Score & Stars */}
      <div>
        <div className="flex items-baseline gap-3">
          <span className="text-4xl sm:text-5xl font-extrabold text-[#1c1713] tracking-tight">{avgRating}</span>
          <div className="mb-0.5">
            <StarRating rating={Math.round(Number(avgRating))} size="lg" />
            <p className="mt-1 text-xs text-[#8a807a]">
              Based on {totalCount} verified review{totalCount !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* 2. Recommendation Callout (Nike / Alo Yoga Benchmark) */}
        <div className="mt-3.5 flex items-center gap-2 rounded-[14px] bg-[#f2f8f4] border border-[#3b724e]/20 px-3 py-2 text-xs font-bold text-[#3b724e] shadow-xs">
          <i className="fa-solid fa-circle-check text-xs shrink-0" />
          <span>{recommendPct}% of shoppers recommend this</span>
        </div>
      </div>

      {/* 3. Star Breakdown — Clickable to Filter */}
      <div className="space-y-2 border-t border-[#efe4dc] pt-4">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a]">
          <span>Rating Breakdown</span>
          {activeStarFilter && (
            <button
              type="button"
              onClick={() => onStarFilter(null)}
              className="text-[#b0875a] hover:underline cursor-pointer"
            >
              Clear Filter
            </button>
          )}
        </div>
        {[5, 4, 3, 2, 1].map((star) => {
          const count = counts[star] ?? 0
          const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0
          const isActive = activeStarFilter === star

          return (
            <button
              key={star}
              type="button"
              onClick={() => onStarFilter(isActive ? null : star)}
              className={`flex w-full items-center gap-2.5 text-xs rounded-[10px] px-2 py-1 transition cursor-pointer ${
                isActive ? 'bg-[#f7eee7] shadow-xs' : 'hover:bg-[#f7f2ee]'
              }`}
            >
              <span className={`w-3 text-right font-bold ${isActive ? 'text-[#b0875a]' : 'text-[#4d4541]'}`}>{star}</span>
              <i className={`fa-solid fa-star text-[10px] ${isActive ? 'text-[#b0875a]' : 'text-[#d9cdc4]'}`} />
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#f1e8e2]">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${isActive ? 'bg-[#b0875a]' : 'bg-[#c9a87a]'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-8 text-right text-[11px] text-[#8a807a] font-medium">{pct}%</span>
            </button>
          )
        })}
      </div>

      {/* 4. Sizing Consensus Spectrum Gauge (Lululemon / Nike Benchmark) */}
      <div className="border-t border-[#efe4dc] pt-4 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a]">
            {isFootwear ? 'Shoe Sizing' : 'Sizing Consensus'}
          </p>
          <span className="text-[10.5px] font-bold text-[#b0875a]">
            {dominantFitPct}% {dominantFit}
          </span>
        </div>

        {/* 3-Point Spectrum Bar */}
        <div className="space-y-1.5">
          <div className="grid grid-cols-3 gap-1">
            <div className={`h-2 rounded-l-full transition ${dominantFit === 'Runs Small' ? 'bg-[#1c1713]' : 'bg-[#f1e8e2]'}`} />
            <div className={`h-2 transition ${dominantFit === 'True to Size' ? 'bg-[#1c1713]' : 'bg-[#f1e8e2]'}`} />
            <div className={`h-2 rounded-r-full transition ${dominantFit === 'Runs Large' ? 'bg-[#1c1713]' : 'bg-[#f1e8e2]'}`} />
          </div>
          <div className="flex justify-between text-[9px] font-semibold uppercase tracking-wider text-[#8a807a]">
            <span>Runs Small</span>
            <span className="font-bold text-[#1c1713]">True to Size</span>
            <span>Runs Large</span>
          </div>
        </div>

        {/* Width Feel (Footwear Exclusive) */}
        {isFootwear && (
          <div className="pt-2.5 border-t border-[#efe4dc]/70 space-y-1.5">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a]">
                Width Feel
              </p>
              <span className="text-[10.5px] font-bold text-[#b0875a]">
                {dominantWidthPct}% {dominantWidth}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              <div className={`h-2 rounded-l-full transition ${dominantWidth === 'Narrow' ? 'bg-[#1c1713]' : 'bg-[#f1e8e2]'}`} />
              <div className={`h-2 transition ${dominantWidth.includes('Standard') ? 'bg-[#1c1713]' : 'bg-[#f1e8e2]'}`} />
              <div className={`h-2 rounded-r-full transition ${dominantWidth === 'Wide' ? 'bg-[#1c1713]' : 'bg-[#f1e8e2]'}`} />
            </div>
            <div className="flex justify-between text-[9px] font-semibold uppercase tracking-wider text-[#8a807a]">
              <span>Narrow</span>
              <span className="font-bold text-[#1c1713]">Standard</span>
              <span>Wide</span>
            </div>
          </div>
        )}
      </div>

      {/* 5. Write Review CTA */}
      <button
        type="button"
        onClick={onWriteReview}
        className="w-full rounded-[16px] border border-dashed border-[#d9cdc4] bg-white py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1c1713] transition hover:border-[#b0875a] hover:bg-[#b0875a] hover:text-white cursor-pointer shadow-2xs"
      >
        <i className="fa-regular fa-pen-to-square mr-2 text-xs" />
        Write a review
      </button>
    </div>
  )
}
