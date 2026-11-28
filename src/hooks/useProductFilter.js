import { useState, useMemo, useCallback } from 'react'

const INITIAL_FILTERS = {
  category: 'all',
  gender: 'all',
  minPrice: 0,
  maxPrice: 10000,
  colors: [],
  sizes: [],
  inStockOnly: false,
  minDiscount: 0,
  sortBy: 'featured',
}

export function useProductFilter(products = [], defaultFilters = {}) {
  const [filters, setFilters] = useState({
    ...INITIAL_FILTERS,
    ...defaultFilters,
  })

  const setFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }, [])

  const toggleArrayFilter = useCallback((key, value) => {
    setFilters((prev) => {
      const current = prev[key] || []
      const next = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
      return { ...prev, [key]: next }
    })
  }, [])

  const resetFilters = useCallback(() => {
    setFilters({ ...INITIAL_FILTERS, ...defaultFilters })
  }, [defaultFilters])

  const activeFilterCount = useMemo(() => {
    let count = 0
    if (filters.category && filters.category !== 'all') count++
    if (filters.gender && filters.gender !== 'all') count++
    if (filters.minPrice > 0 || filters.maxPrice < 10000) count++
    if (filters.colors?.length > 0) count += filters.colors.length
    if (filters.sizes?.length > 0) count += filters.sizes.length
    if (filters.inStockOnly) count++
    if (filters.minDiscount > 0) count++
    return count
  }, [filters])

  const filteredProducts = useMemo(() => {
    if (!products || products.length === 0) return []

    return products
      .filter((p) => {

        if (filters.category && filters.category !== 'all') {
          if (p.category !== filters.category && p.group !== filters.category) {
            return false
          }
        }

        if (filters.gender && filters.gender !== 'all') {
          if (p.group?.toLowerCase() !== filters.gender.toLowerCase()) {
            return false
          }
        }

        const price = Number(p.price || 0)
        if (price < filters.minPrice || price > filters.maxPrice) {
          return false
        }

        if (filters.colors && filters.colors.length > 0) {
          const productColors = p.colors || []
          const hasMatchingColor = filters.colors.some((c) =>
            productColors.includes(c)
          )
          if (!hasMatchingColor) return false
        }

        if (filters.inStockOnly && p.stock === 0) {
          return false
        }

        if (filters.minDiscount > 0) {
          if (!p.originalPrice || p.originalPrice <= p.price) return false
          const pct = Math.round(
            ((p.originalPrice - p.price) / p.originalPrice) * 100
          )
          if (pct < filters.minDiscount) return false
        }

        return true
      })
      .sort((a, b) => {
        switch (filters.sortBy) {
          case 'price-low':
            return (a.price || 0) - (b.price || 0)
          case 'price-high':
            return (b.price || 0) - (a.price || 0)
          case 'rating':
            return (b.rating || 0) - (a.rating || 0)
          case 'newest':
            return (b.id || 0) - (a.id || 0)
          case 'featured':
          default:
            return 0
        }
      })
  }, [products, filters])

  return {
    filters,
    setFilter,
    toggleArrayFilter,
    resetFilters,
    activeFilterCount,
    filteredProducts,
    totalCount: filteredProducts.length,
  }
}
