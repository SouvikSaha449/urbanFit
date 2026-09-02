import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { useProductFilter } from '../hooks/useProductFilter'

const MOCK_PRODUCTS = [
  { id: 1, title: 'Linen Shirt', price: 1500, category: 'mens-shirts', colors: ['White', 'Olive'], rating: 4.8, originalPrice: 2000 },
  { id: 2, title: 'Silk Dress', price: 3500, category: 'womens-dresses', colors: ['Black'], rating: 4.9, originalPrice: 3500 },
  { id: 3, title: 'Pleated Trouser', price: 2500, category: 'mens-trousers', colors: ['Olive'], rating: 4.5, originalPrice: 3000 },
]

describe('useProductFilter Headless Hook', () => {
  it('returns all products by default', () => {
    const { result } = renderHook(() => useProductFilter(MOCK_PRODUCTS))
    expect(result.current.filteredProducts).toHaveLength(3)
    expect(result.current.activeFilterCount).toBe(0)
  })

  it('filters by category accurately', () => {
    const { result } = renderHook(() => useProductFilter(MOCK_PRODUCTS))

    act(() => {
      result.current.setFilter('category', 'mens-shirts')
    })

    expect(result.current.filteredProducts).toHaveLength(1)
    expect(result.current.filteredProducts[0].title).toBe('Linen Shirt')
    expect(result.current.activeFilterCount).toBe(1)
  })

  it('filters by multi-select color array', () => {
    const { result } = renderHook(() => useProductFilter(MOCK_PRODUCTS))

    act(() => {
      result.current.toggleArrayFilter('colors', 'Olive')
    })

    expect(result.current.filteredProducts).toHaveLength(2)
    expect(result.current.filteredProducts.map((p) => p.id)).toEqual([1, 3])
  })

  it('sorts products by price low-to-high', () => {
    const { result } = renderHook(() => useProductFilter(MOCK_PRODUCTS))

    act(() => {
      result.current.setFilter('sortBy', 'price-low')
    })

    expect(result.current.filteredProducts[0].price).toBe(1500)
    expect(result.current.filteredProducts[1].price).toBe(2500)
    expect(result.current.filteredProducts[2].price).toBe(3500)
  })
})
