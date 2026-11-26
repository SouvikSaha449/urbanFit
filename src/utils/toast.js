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
