import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { useDebounce } from '../hooks/useDebounce'

describe('useDebounce Hook', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('debounces rapid value changes until delay passes', () => {
    const { result, rerender } = renderHook(({ value, delay }) => useDebounce(value, delay), {
      initialProps: { value: 'linen', delay: 300 },
    })

    expect(result.current).toBe('linen')

    // Update input rapidly
    rerender({ value: 'linen shirts', delay: 300 })
    expect(result.current).toBe('linen') // Not updated yet

    // Fast-forward time
    act(() => {
      vi.advanceTimersByTime(300)
    })

    expect(result.current).toBe('linen shirts')
  })
})
