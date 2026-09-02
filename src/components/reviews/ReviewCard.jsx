import StarRating from '../ui/StarRating'

// A single customer review card.
export default function ReviewCard({ review }) {
  return (
    <article
      className={`rounded-[22px] border bg-white p-5 shadow-[0_4px_16px_rgba(28,23,19,0.04)] ${
        review.userSubmitted ? 'border-[#b0875a]/40 bg-[#fffdf9]' : 'border-[#efe4dc]'
      }`}
    >
      {review.userSubmitted && (
        <p className="mb-3 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#b0875a]">
          <i className="fa-solid fa-circle-check text-[11px]" />
          Your review
        </p>
      )}
      <div className="flex items-start justify-between gap-3">
        <div>
          <StarRating rating={review.rating} />
          {review.title && (
            <p className="mt-1.5 text-sm font-bold text-[#1c1713]">{review.title}</p>
          )}
          <p className="mt-1.5 text-sm font-semibold text-[#1c1713]">{review.name}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-[0.14em] text-[#8a807a]">{review.date}</p>
          {review.verified && (
            <p className="mt-1 flex items-center justify-end gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5a8a6a]">
              <i className="fa-solid fa-circle-check text-[10px]" />
              Verified purchase
            </p>
          )}
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-[#4d4541]">{review.text}</p>
    </article>
  )
}
