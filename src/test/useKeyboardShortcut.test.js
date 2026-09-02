import { renderHook } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { useKeyboardShortcut } from '../hooks/useKeyboardShortcut'

describe('useKeyboardShortcut Hook', () => {
  it('triggers callback on matching key press', () => {
    const callback = vi.fn()
    renderHook(() => useKeyboardShortcut('/', callback))

    window.dispatchEvent(new KeyboardEvent('keydown', { key: '/' }))
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('ignores shortcut when typing in input field unless key is Escape', () => {
    const callback = vi.fn()
    renderHook(() => useKeyboardShortcut('b', callback))

    const input = document.createElement('input')
    document.body.appendChild(input)

    const event = new KeyboardEvent('keydown', { key: 'b', bubbles: true })
    Object.defineProperty(event, 'target', { value: input })

    window.dispatchEvent(event)
    expect(callback).not.toHaveBeenCalled()

    document.body.removeChild(input)
  })
})
