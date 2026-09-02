import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { useInfiniteBatch } from '../hooks/useInfiniteBatch'

describe('useInfiniteBatch Hook', () => {
  const items = Array.from({ length: 20 }, (_, i) => ({ id: i + 1, title: `Product ${i + 1}` }))

  it('initially slices array to initialBatch size', () => {
    const { result } = renderHook(() => useInfiniteBatch(items, { initialBatch: 8, batchSize: 6 }))

    expect(result.current.visibleItems).toHaveLength(8)
    expect(result.current.hasMore).toBe(true)
    expect(result.current.totalCount).toBe(20)
  })

  it('increments loaded count when loadMore is called', () => {
    const { result } = renderHook(() => useInfiniteBatch(items, { initialBatch: 8, batchSize: 6 }))

    act(() => {
      result.current.loadMore()
    })

    expect(result.current.visibleItems).toHaveLength(14)
    expect(result.current.hasMore).toBe(true)

    act(() => {
      result.current.loadMore()
    })

    expect(result.current.visibleItems).toHaveLength(20)
    expect(result.current.hasMore).toBe(false)
  })
})
