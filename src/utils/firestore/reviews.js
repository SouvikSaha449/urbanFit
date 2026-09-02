import { db } from '../../firebase'
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore'

const REVIEWS_STORAGE_KEY = 'urbanfit_user_reviews_v1'

function isFirebaseConfigured() {
  try {
    return Boolean(db && db.app && db.type === 'firestore')
  } catch {
    return false
  }
}

function getLocalReviews(productId) {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY)
    if (!raw) return []
    const all = JSON.parse(raw)
    return (all[productId] || [])
  } catch {
    return []
  }
}

function saveLocalReview(productId, review) {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY)
    const all = raw ? JSON.parse(raw) : {}
    if (!all[productId]) all[productId] = []
    all[productId].unshift(review)
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(all))
  } catch {
    // ignore
  }
}

/**
 * Fetch all verified customer reviews for a given product
 */
export async function fetchProductReviews(productId) {
  const localList = getLocalReviews(productId)

  if (!isFirebaseConfigured()) {
    return localList
  }

  try {
    const reviewsRef = collection(db, 'reviews')
    const q = query(
      reviewsRef,
      where('productId', '==', productId),
      orderBy('createdAt', 'desc')
    )
    const snapshot = await getDocs(q)
    const firestoreReviews = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))

    // Merge without duplicates
    const combined = [...firestoreReviews]
    for (const loc of localList) {
      if (!combined.some((r) => r.id === loc.id || (r.text === loc.text && r.name === loc.name))) {
        combined.push(loc)
      }
    }
    return combined
  } catch {
    return localList
  }
}

/**
 * Submit a new customer review for a product
 */
export async function submitProductReview(productId, reviewData) {
  const overallRating = Number(reviewData.rating) || 5
  const newReview = {
    id: `rev-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    productId,
    name: reviewData.name?.trim() || 'Anonymous Shopper',
    title: reviewData.title?.trim() || null,
    rating: overallRating,
    quality: Number(reviewData.quality) || overallRating,
    fit: Number(reviewData.fit) || overallRating,
    comfort: Number(reviewData.comfort) || overallRating,
    text: reviewData.text?.trim() || '',
    date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
    verified: true,
    userSubmitted: true,
    createdAt: new Date().toISOString(),
  }

  // Always save locally immediately for optimistic UI
  saveLocalReview(productId, newReview)

  // Sync to Firestore in the background
  if (isFirebaseConfigured()) {
    try {
      const reviewsRef = collection(db, 'reviews')
      await addDoc(reviewsRef, {
        ...newReview,
        serverCreatedAt: serverTimestamp(),
      })
    } catch {
      // Local fallback is already active
    }
  }

  return newReview
}

/**
 * Recalculate dynamic rating summary and attribute scores from an array of reviews
 */
export function calculateReviewStats(reviews = [], baseRating = 4.8, baseReviewsCount = 120) {
  if (!Array.isArray(reviews) || reviews.length === 0) {
    const recPct = Math.min(98, Math.max(85, Math.round(baseRating * 19.5)))
    return {
      averageRating: baseRating,
      totalCount: baseReviewsCount,
      recommendPct: recPct,
      fitBreakdown: {
        runsSmall: 6,
        trueToSize: 88,
        runsLarge: 6,
        dominant: 'True to Size',
        dominantPct: 88,
      },
      widthBreakdown: {
        narrow: 5,
        standard: 90,
        wide: 5,
        dominant: 'Standard Width',
        dominantPct: 90,
      },
      distribution: { 5: 75, 4: 18, 3: 5, 2: 1, 1: 1 },
    }
  }

  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
  let sum = 0
  let recCount = 0
  const fitCounts = { 'Runs Small': 0, 'True to Size': 0, 'Runs Large': 0 }
  const widthCounts = { 'Narrow': 0, 'Standard': 0, 'Wide': 0 }
  let totalWithFit = 0
  let totalWithWidth = 0

  for (const r of reviews) {
    const star = Math.min(5, Math.max(1, Math.round(r.rating || 5)))
    counts[star] = (counts[star] || 0) + 1
    const rVal = Number(r.rating) || 5
    sum += rVal
    if (r.recommend !== false) {
      recCount++
    }
    if (r.fitTag) {
      fitCounts[r.fitTag] = (fitCounts[r.fitTag] || 0) + 1
      totalWithFit++
    }
    if (r.widthTag) {
      widthCounts[r.widthTag] = (widthCounts[r.widthTag] || 0) + 1
      totalWithWidth++
    }
  }

  const total = reviews.length
  const avg = Math.round((sum / total) * 10) / 10
  const recPct = Math.round((recCount / total) * 100)

  const distribution = {}
  for (let s = 1; s <= 5; s++) {
    distribution[s] = total > 0 ? Math.round((counts[s] / total) * 100) : 0
  }

  // Sizing consensus
  const fitBreakdown = totalWithFit > 0 ? {
    runsSmall: Math.round((fitCounts['Runs Small'] / totalWithFit) * 100),
    trueToSize: Math.round((fitCounts['True to Size'] / totalWithFit) * 100),
    runsLarge: Math.round((fitCounts['Runs Large'] / totalWithFit) * 100),
    dominant: fitCounts['Runs Small'] > fitCounts['True to Size'] && fitCounts['Runs Small'] > fitCounts['Runs Large']
      ? 'Runs Small'
      : fitCounts['Runs Large'] > fitCounts['True to Size']
        ? 'Runs Large'
        : 'True to Size',
    dominantPct: Math.round((Math.max(fitCounts['Runs Small'], fitCounts['True to Size'], fitCounts['Runs Large']) / totalWithFit) * 100),
  } : {
    runsSmall: 5,
    trueToSize: 90,
    runsLarge: 5,
    dominant: 'True to Size',
    dominantPct: 90,
  }

  // Width consensus
  const widthBreakdown = totalWithWidth > 0 ? {
    narrow: Math.round((widthCounts['Narrow'] / totalWithWidth) * 100),
    standard: Math.round((widthCounts['Standard'] / totalWithWidth) * 100),
    wide: Math.round((widthCounts['Wide'] / totalWithWidth) * 100),
    dominant: widthCounts['Narrow'] > widthCounts['Standard'] && widthCounts['Narrow'] > widthCounts['Wide']
      ? 'Narrow'
      : widthCounts['Wide'] > widthCounts['Standard']
        ? 'Wide'
        : 'Standard Width',
    dominantPct: Math.round((Math.max(widthCounts['Narrow'], widthCounts['Standard'], widthCounts['Wide']) / totalWithWidth) * 100),
  } : {
    narrow: 5,
    standard: 90,
    wide: 5,
    dominant: 'Standard Width',
    dominantPct: 90,
  }

  return {
    averageRating: avg,
    totalCount: total,
    recommendPct: recPct,
    fitBreakdown,
    widthBreakdown,
    distribution,
  }
}
