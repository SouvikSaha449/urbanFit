import { describe, it, expect, vi } from 'vitest'
import { toast } from '../utils/toast'

describe('toast Imperative Dispatcher', () => {
  it('notifies subscribers with message and success type', () => {
    const subscriber = vi.fn()
    const unsubscribe = toast.subscribe(subscriber)

    toast.success('Promocode applied!')

    expect(subscriber).toHaveBeenCalledWith({
      message: 'Promocode applied!',
      type: 'success',
    })

    unsubscribe()
  })

  it('notifies subscribers with error type', () => {
    const subscriber = vi.fn()
    const unsubscribe = toast.subscribe(subscriber)

    toast.error('Card declined.')

    expect(subscriber).toHaveBeenCalledWith({
      message: 'Card declined.',
      type: 'error',
    })

    unsubscribe()
  })
})
