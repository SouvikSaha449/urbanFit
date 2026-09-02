/**
 * toast.js — Standalone Imperative Toast Dispatcher
 *
 * Allows firing toast alerts from anywhere in the codebase (including helper utilities,
 * network handlers, and outside the React component tree).
 *
 * Usage:
 * import { toast } from '../utils/toast'
 * toast.success('Added to bag!')
 * toast.error('Payment failed')
 */

const listeners = new Set()

export const toast = {
  subscribe(fn) {
    listeners.add(fn)
    return () => listeners.delete(fn)
  },

  success(message, options = {}) {
    this.notify({ message, type: 'success', ...options })
  },

  error(message, options = {}) {
    this.notify({ message, type: 'error', ...options })
  },

  info(message, options = {}) {
    this.notify({ message, type: 'info', ...options })
  },

  notify(toastItem) {
    listeners.forEach((listener) => {
      try {
        listener(toastItem)
      } catch {}
    })
  },
}
