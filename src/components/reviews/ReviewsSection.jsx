import { useState, useEffect } from 'react'
import RatingSummary from './RatingSummary'
import ReviewCard from './ReviewCard'
import WriteReviewForm from './WriteReviewForm'
import BaseModal from '../ui/BaseModal'
import { fetchProductReviews, submitProductReview, calculateReviewStats } from '../../utils/firestore/reviews'

// Full reviews section: rating summary + review cards + write-review modal (Universal Fashion Benchmark).
export default function ReviewsSection({ product }) {
  const [userReviews, setUserReviews] = useState([])
  const [modalOpen, setModalOpen]     = useState(false)
  const [starFilter, setStarFilter]   = useState(null)
  const [sortBy, setSortBy]           = useState('recent')

  const isFootwear = Boolean(
    product.category?.includes('shoes') ||
    product.category?.includes('sneakers') ||
    product.category?.includes('footwear')
  )

  useEffect(() => {
    let active = true
    fetchProductReviews(product.id).then((reviews) => {
      if (active) setUserReviews(reviews)
    })
    return () => { active = false }
  }, [product.id])

  const allReviews = userReviews

  // Apply star filtering
  const filteredReviews = starFilter
    ? allReviews.filter((r) => r.rating === starFilter)
    : allReviews

  // Apply sorting
  const displayedReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === 'highest') return (b.rating || 5) - (a.rating || 5)
    if (sortBy === 'lowest') return (a.rating || 5) - (b.rating || 5)
    // Default 'recent'
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
  })

  const totalCount = allReviews.length

  const stats = calculateReviewStats(allReviews, Number(product.rating || 4.8), Number(product.reviews || 0))
  const avgRating = totalCount > 0
    ? stats.averageRating.toFixed(1)
    : (product.rating ? Number(product.rating).toFixed(1) : '5.0')

  const counts = {
    5: allReviews.filter((r) => r.rating === 5).length,
    4: allReviews.filter((r) => r.rating === 4).length,
    3: allReviews.filter((r) => r.rating === 3).length,
    2: allReviews.filter((r) => r.rating === 2).length,
    1: allReviews.filter((r) => r.rating === 1).length,
  }

  async function handleNewReview(reviewData) {
    const saved = await submitProductReview(product.id, reviewData)
    setUserReviews((prev) => [saved, ...prev])
  }

  return (
    <section className="mt-12 sm:mt-16 max-w-6xl mx-auto">
      {/* 1. Header with Direct Call to Action */}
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

      <div className="grid gap-6 lg:grid-cols-[290px_1fr]">
        {/* 2. Left Summary Panel with Sizing & Recommendation Spectrum */}
        <RatingSummary
          avgRating={avgRating}
          totalCount={totalCount}
          counts={counts}
          recommendPct={stats.recommendPct}
          fitBreakdown={stats.fitBreakdown}
          widthBreakdown={stats.widthBreakdown}
          isFootwear={isFootwear}
          onWriteReview={() => setModalOpen(true)}
          onStarFilter={setStarFilter}
          activeStarFilter={starFilter}
        />

        {/* 3. Right Review Feed */}
        <div className="space-y-4">
          {/* Sorting & Filter Toolbar (Nike / Alo Yoga / SSENSE Benchmark) */}
          <div className="flex items-center justify-between gap-3 rounded-[16px] border border-[#efe4dc] bg-[#fffaf7] p-3 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#4d4541]">
              <span>Sort by:</span>
              <div className="flex items-center gap-1">
                {[
                  { id: 'recent', label: 'Most Recent' },
                  { id: 'highest', label: 'Highest Rated' },
                  { id: 'lowest', label: 'Lowest Rated' },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSortBy(s.id)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition cursor-pointer ${
                      sortBy === s.id
                        ? 'bg-[#1c1713] text-white shadow-xs'
                        : 'bg-white border border-[#efe4dc] text-[#4d4541] hover:border-[#b0875a]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {starFilter && (
              <button
                type="button"
                onClick={() => setStarFilter(null)}
                className="text-[10px] font-bold uppercase tracking-wider text-[#b0875a] hover:underline cursor-pointer shrink-0"
              >
                Clear {starFilter}★ Filter ✕
              </button>
            )}
          </div>

          {displayedReviews.length === 0 ? (
            starFilter ? (
              <div className="rounded-[18px] border border-dashed border-[#d9cdc4] bg-[#fffaf7] p-8 text-center">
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
                  Have you purchased this item? Be the first to share your sizing and styling experience with the community.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1c1713] px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition cursor-pointer shadow-md"
                >
                  <i className="fa-regular fa-pen-to-square text-xs" />
                  <span>Write the First Review</span>
                </button>
              </div>
            )
          ) : (
            displayedReviews.map((review, idx) => (
              <ReviewCard key={review.id || idx} review={review} />
            ))
          )}
        </div>
      </div>

      {/* Write review modal */}
      <BaseModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        subtitle={`UrbanFit · ${product.category?.replaceAll('-', ' ')}`}
        title="Write a Review"
        maxWidth="max-w-lg"
      >
        <WriteReviewForm
          product={product}
          onClose={() => setModalOpen(false)}
          onSubmit={handleNewReview}
        />
      </BaseModal>
    </section>
  )
}
