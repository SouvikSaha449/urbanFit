import { useState } from 'react'
import RatingSummary from './RatingSummary'
import ReviewCard from './ReviewCard'
import WriteReviewForm from './WriteReviewForm'
import BaseModal from '../ui/BaseModal'

const REVIEWS_KEY = (id) => `urbanfit-reviews-${id}`

function loadStoredReviews(productId) {
  try {
    const raw = window.localStorage.getItem(REVIEWS_KEY(productId))
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

function saveStoredReviews(productId, reviews) {
  try {
    window.localStorage.setItem(REVIEWS_KEY(productId), JSON.stringify(reviews))
  } catch { /* ignore */ }
}

// Full reviews section: rating summary + review cards + write-review modal (Genuine User Reviews only).
export default function ReviewsSection({ product }) {
  const [userReviews, setUserReviews] = useState(() => loadStoredReviews(product.id))
  const [modalOpen, setModalOpen] = useState(false)
  const [starFilter, setStarFilter] = useState(null)

  const allReviews = userReviews
  const displayedReviews = starFilter ? allReviews.filter((r) => r.rating === starFilter) : allReviews
  const totalCount = allReviews.length

  const avgRating = totalCount > 0
    ? (allReviews.reduce((s, r) => s + Number(r.rating || 5), 0) / totalCount).toFixed(1)
    : (product.rating ? Number(product.rating).toFixed(1) : '5.0')

  const counts = {
    5: allReviews.filter((r) => r.rating === 5).length,
    4: allReviews.filter((r) => r.rating === 4).length,
    3: allReviews.filter((r) => r.rating === 3).length,
    2: allReviews.filter((r) => r.rating === 2).length,
    1: allReviews.filter((r) => r.rating === 1).length,
  }

  function handleNewReview(review) {
    const updated = [review, ...userReviews]
    setUserReviews(updated)
    saveStoredReviews(product.id, updated)
  }

  return (
    <section className="mt-12 sm:mt-16 max-w-6xl mx-auto">
      {/* Clean Header */}
      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#efe4dc] pb-5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">
            Verified Customer Feedback
          </p>
          <h2 className="mt-1 text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-[0.08em] text-[#1c1713] flex items-center gap-3">
            <span>Ratings &amp; Reviews</span>
            <span className="text-xs sm:text-sm font-semibold text-[#8a807a] normal-case tracking-normal">
              ({totalCount})
            </span>
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border border-[#1c1713] bg-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1c1713] transition hover:bg-[#1c1713] hover:text-white cursor-pointer shadow-2xs shrink-0"
        >
          <i className="fa-regular fa-pen-to-square text-xs" />
          <span>Write a Review</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <RatingSummary
          avgRating={avgRating}
          totalCount={totalCount}
          counts={counts}
          onWriteReview={() => setModalOpen(true)}
          onStarFilter={setStarFilter}
          activeStarFilter={starFilter}
        />

        <div className="space-y-4">
          {/* Active star filter indicator */}
          {starFilter && (
            <div className="flex items-center justify-between rounded-[12px] border border-[#efe4dc] bg-[#fffaf7] px-4 py-2.5">
              <p className="text-xs font-semibold text-[#4d4541]">
                Showing <strong className="text-[#1c1713]">{starFilter}★</strong> reviews ({displayedReviews.length})
              </p>
              <button
                type="button"
                onClick={() => setStarFilter(null)}
                className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8a807a] hover:text-[#1c1713] transition cursor-pointer underline underline-offset-2"
              >
                Show all
              </button>
            </div>
          )}

          {displayedReviews.length === 0 ? (
            starFilter ? (
              <div className="rounded-[16px] border border-dashed border-[#d9cdc4] bg-[#fffaf7] p-8 text-center">
                <p className="text-sm font-bold text-[#1c1713]">No {starFilter}★ reviews found</p>
                <button
                  type="button"
                  onClick={() => setStarFilter(null)}
                  className="mt-3 text-xs font-bold text-[#b0875a] underline underline-offset-4 cursor-pointer"
                >
                  View all reviews
                </button>
              </div>
            ) : (
              <div className="rounded-[20px] border border-dashed border-[#d9cdc4] bg-[#fffaf7] p-10 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#f4ebe1] text-[#b0875a]">
                  <i className="fa-regular fa-star text-lg" />
                </div>
                <p className="text-base font-bold uppercase tracking-wide text-[#1c1713]">No customer reviews yet</p>
                <p className="mt-1 text-xs text-[#8a807a] max-w-sm mx-auto">
                  Have you purchased this item? Be the first to share your experience with the community.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1c1713] px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition cursor-pointer"
                >
                  <i className="fa-regular fa-pen-to-square text-xs" />
                  <span>Write the First Review</span>
                </button>
              </div>
            )
          ) : (
            displayedReviews.map((review, idx) => (
              <ReviewCard key={idx} review={review} />
            ))
          )}
        </div>
      </div>

      {/* Write review modal */}
      <BaseModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        subtitle={`UrbanFit · ${product.category.replaceAll('-', ' ')}`}
        title="Write a Review"
        maxWidth="max-w-lg"
      >
        <p className="text-xs text-[#8a807a] -mt-2 mb-4">{product.title}</p>
        <WriteReviewForm
          product={product}
          onClose={() => setModalOpen(false)}
          onSubmit={handleNewReview}
        />
      </BaseModal>
    </section>
  )
}
