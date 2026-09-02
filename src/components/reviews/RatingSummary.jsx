import StarRating from '../ui/StarRating'

const ATTRIBUTES = [
  ['Quality', 4.8],
  ['Fit',     4.6],
  ['Comfort', 4.9],
]

// Left-panel rating summary: big score, breakdown bars, attribute bars, write-review CTA.
export default function RatingSummary({ avgRating, totalCount, counts, onWriteReview, onStarFilter, activeStarFilter }) {
  return (
    <div className="rounded-[24px] border border-[#efe4dc] bg-[#fffaf7] p-6">
      {/* Overall score */}
      <div className="flex items-end gap-3">
        <span className="text-5xl font-bold text-[#1c1713]">{avgRating}</span>
        <div className="mb-1">
          <StarRating rating={Math.round(Number(avgRating))} size="lg" />
          <p className="mt-1 text-xs text-[#8a807a]">
            {totalCount} review{totalCount !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Star breakdown — clickable to filter */}
      <div className="mt-5 space-y-2">
        {[5, 4, 3, 2, 1].map((star) => {
          const pct = totalCount > 0 ? Math.round(((counts[star] ?? 0) / totalCount) * 100) : 0
          const isActive = activeStarFilter === star
          return (
            <button
              key={star}
              type="button"
              onClick={() => onStarFilter(isActive ? null : star)}
              className={`flex w-full items-center gap-2.5 text-xs rounded-lg px-1.5 py-1 transition cursor-pointer ${
                isActive ? 'bg-[#f7eee7]' : 'hover:bg-[#f7f2ee]'
              }`}
            >
              <span className={`w-3 text-right font-semibold ${isActive ? 'text-[#b0875a]' : 'text-[#4d4541]'}`}>{star}</span>
              <i className={`fa-solid fa-star text-[10px] ${isActive ? 'text-[#b0875a]' : 'text-[#d9cdc4]'}`} />
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#f1e8e2]">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${isActive ? 'bg-[#b0875a]' : 'bg-[#c9a87a]'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-7 text-right text-[#8a807a]">{pct}%</span>
            </button>
          )
        })}
      </div>

      {/* Attribute bars */}
      <div className="mt-5 space-y-2.5 border-t border-[#efe4dc] pt-5 text-xs">
        {ATTRIBUTES.map(([label, score]) => (
          <div key={label}>
            <div className="mb-1 flex justify-between font-semibold text-[#4d4541]">
              <span>{label}</span>
              <span className="text-[#b0875a]">{score}</span>
            </div>
            <div className="h-1.5 rounded-full bg-[#f1e8e2]">
              <div
                className="h-full rounded-full bg-[#b0875a]"
                style={{ width: `${(score / 5) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Write CTA */}
      <button
        type="button"
        onClick={onWriteReview}
        className="mt-5 w-full rounded-[14px] border border-dashed border-[#d9cdc4] bg-white py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4d4541] transition hover:border-[#b0875a] hover:text-[#1c1713]"
      >
        <i className="fa-regular fa-pen-to-square mr-1.5" />
        Write a review
      </button>
    </div>
  )
}
