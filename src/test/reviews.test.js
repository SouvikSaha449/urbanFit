import { describe, it, expect, beforeEach } from 'vitest'
import { submitProductReview, fetchProductReviews, calculateReviewStats } from '../utils/firestore/reviews'

describe('Product Reviews Service', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('submits a review and retrieves it from storage', async () => {
    const review = await submitProductReview('test-prod-1', {
      name: 'Rohan Sharma',
      title: 'Exceptional fit and finish',
      rating: 5,
      text: 'The fabric feels so premium, sizing is spot on!',
    })

    expect(review.id).toBeDefined()
    expect(review.name).toBe('Rohan Sharma')
    expect(review.rating).toBe(5)

    const list = await fetchProductReviews('test-prod-1')
    expect(list.length).toBe(1)
    expect(list[0].text).toContain('fabric feels so premium')
  })

  it('calculates dynamic rating statistics accurately', () => {
    const mockReviews = [
      { rating: 5 },
      { rating: 5 },
      { rating: 4 },
      { rating: 4 },
      { rating: 3 },
    ]

    const stats = calculateReviewStats(mockReviews)
    expect(stats.totalCount).toBe(5)
    expect(stats.averageRating).toBe(4.2)
    expect(stats.distribution[5]).toBe(40)
    expect(stats.distribution[4]).toBe(40)
    expect(stats.distribution[3]).toBe(20)
  })

  it('returns baseline fallback stats when reviews array is empty', () => {
    const stats = calculateReviewStats([], 4.9, 150)
    expect(stats.averageRating).toBe(4.9)
    expect(stats.totalCount).toBe(150)
  })
})
