import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed'

describe('useRecentlyViewed Hook', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('tracks product views and deduplicates items', () => {
    const { result } = renderHook(() => useRecentlyViewed())

    act(() => {
      result.current.addProduct({ id: 1, title: 'Linen Shirt' })
      result.current.addProduct({ id: 2, title: 'Silk Dress' })
      result.current.addProduct({ id: 1, title: 'Linen Shirt' })
    })

    expect(result.current.recentlyViewed).toHaveLength(2)
    expect(result.current.recentlyViewed[0].id).toBe(1)
    expect(result.current.recentlyViewed[1].id).toBe(2)
  })

  it('clears browsing history', () => {
    const { result } = renderHook(() => useRecentlyViewed())

    act(() => {
      result.current.addProduct({ id: 5, title: 'Sneaker' })
      result.current.clearHistory()
    })

    expect(result.current.recentlyViewed).toEqual([])
  })
})
