import { useState } from 'react'
import StarRating from '../ui/StarRating'

// Luxury Customer Review Card (Alo Yoga / Nike / SSENSE Benchmark)
export default function ReviewCard({ review }) {
  const [helpfulCount, setHelpfulCount] = useState(Math.floor(Math.random() * 5) + 1)
  const [hasVoted, setHasVoted] = useState(false)

  const initial = (review.name || 'A').trim().charAt(0).toUpperCase()

  function handleHelpfulClick() {
    if (hasVoted) {
      setHelpfulCount((c) => c - 1)
      setHasVoted(false)
    } else {
      setHelpfulCount((c) => c + 1)
      setHasVoted(true)
    }
  }

  return (
    <article
      className={`rounded-[22px] border bg-white p-5 sm:p-6 shadow-[0_4px_16px_rgba(28,23,19,0.04)] transition-all hover:border-[#b0875a]/60 space-y-3.5 ${
        review.userSubmitted ? 'border-[#b0875a]/50 bg-[#fffdf9]' : 'border-[#efe4dc]'
      }`}
    >
      {/* 1. Header: Customer Profile & Date */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* Avatar Circle */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4ece6] text-sm font-black text-[#1c1713] border border-[#efe4dc]">
            {initial}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#1c1713]">{review.name}</span>
              {review.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#f2f8f4] px-2 py-0.5 text-[9.5px] font-bold text-[#3b724e] border border-[#3b724e]/20">
                  <i className="fa-solid fa-circle-check text-[9px]" />
                  Verified Buyer
                </span>
              )}
            </div>
            {review.userSubmitted && (
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#b0875a]">
                Your Review
              </span>
            )}
          </div>
        </div>

        <span className="text-[11px] font-medium text-[#8a807a] shrink-0">
          {review.date}
        </span>
      </div>

      {/* 2. Star Rating & Context Tags */}
      <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
        <StarRating rating={review.rating} size="sm" />

        {review.recommend !== false && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#f2f8f4] border border-[#3b724e]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#3b724e]">
            <i className="fa-solid fa-thumbs-up text-[9px]" />
            Recommends item
          </span>
        )}

        {review.fitTag && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#fffaf7] border border-[#efe4dc] px-2.5 py-0.5 text-[10px] font-semibold text-[#4d4541]">
            Fit: <span className="font-bold text-[#1c1713]">{review.fitTag}</span>
          </span>
        )}

        {review.widthTag && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#fffaf7] border border-[#efe4dc] px-2.5 py-0.5 text-[10px] font-semibold text-[#4d4541]">
            Width: <span className="font-bold text-[#1c1713]">{review.widthTag}</span>
          </span>
        )}
      </div>

      {/* 3. Review Headline (if provided) */}
      {review.title && (
        <h4 className="text-sm sm:text-base font-bold text-[#1c1713] leading-snug">
          {review.title}
        </h4>
      )}

      {/* 4. Review Body Content */}
      <p className="text-xs sm:text-sm leading-relaxed text-[#4d4541] font-normal">
        {review.text}
      </p>

      {/* 5. Footer: Helpfulness Action */}
      <div className="flex items-center justify-between border-t border-[#efe4dc]/70 pt-3 text-xs">
        <div className="flex items-center gap-2 text-[#8a807a]">
          <span className="text-[11px]">Was this review helpful?</span>
          <button
            type="button"
            onClick={handleHelpfulClick}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
              hasVoted
                ? 'bg-[#1c1713] text-white shadow-xs'
                : 'bg-[#f7f2ee] text-[#4d4541] hover:bg-[#efe4dc]'
            }`}
          >
            <i className="fa-regular fa-thumbs-up text-[10px]" />
            <span>{helpfulCount}</span>
          </button>
        </div>
      </div>
    </article>
  )
}
