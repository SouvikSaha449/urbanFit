import { useEffect } from 'react'

let lockCount = 0
let originalOverflow = ''
let originalPaddingRight = ''

export function lockBodyScroll() {
  if (typeof document === 'undefined') return

  if (lockCount === 0) {
    originalOverflow = document.body.style.overflow
    originalPaddingRight = document.body.style.paddingRight

    // Prevent layout shift from scrollbar disappearing
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }
    document.body.style.overflow = 'hidden'
  }
  lockCount += 1
}

export function unlockBodyScroll() {
  if (typeof document === 'undefined') return

  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0) {
    document.body.style.overflow = originalOverflow
    document.body.style.paddingRight = originalPaddingRight
  }
}

/**
 * Hook to automatically lock/unlock body scroll when a modal or drawer is open.
 */
export function useScrollLock(isLocked = false) {
  useEffect(() => {
    if (isLocked) {
      lockBodyScroll()
      return () => {
        unlockBodyScroll()
      }
    }
  }, [isLocked])
}
