import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'

describe('useOnlineStatus Hook', () => {
  it('detects online status and updates on network transition events', () => {
    const { result } = renderHook(() => useOnlineStatus())

    expect(typeof result.current).toBe('boolean')

    act(() => {
      window.dispatchEvent(new Event('offline'))
    })
    expect(result.current).toBe(false)

    act(() => {
      window.dispatchEvent(new Event('online'))
    })
    expect(result.current).toBe(true)
  })
})
