import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'urbanfit_recently_viewed'
const MAX_ITEMS = 8

/**
 * useRecentlyViewed — Manages persistent recently viewed products in localStorage
 */
export function useRecentlyViewed() {
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  // Add product to recently viewed
  const addProduct = useCallback((product) => {
    if (!product || !product.id) return

    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => String(p.id) !== String(product.id))
      const updated = [product, ...filtered].slice(0, MAX_ITEMS)
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      } catch {}
      return updated
    })
  }, [])

  const clearHistory = useCallback(() => {
    setRecentlyViewed([])
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {}
  }, [])

  return {
    recentlyViewed,
    addProduct,
    clearHistory,
  }
}
