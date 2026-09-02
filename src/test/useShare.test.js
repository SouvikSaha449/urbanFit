import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useShare } from '../hooks/useShare'

describe('useShare Hook', () => {
  beforeEach(() => {
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    })
  })

  it('copies URL to clipboard when navigator.share is unavailable', async () => {
    const { result } = renderHook(() => useShare())

    let success = false
    await act(async () => {
      success = await result.current.share({
        title: 'Linen Shirt',
        url: 'https://urbanfit.com/product/1',
      })
    })

    expect(success).toBe(true)
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('https://urbanfit.com/product/1')
  })
})
