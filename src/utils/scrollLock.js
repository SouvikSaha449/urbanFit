import { useEffect } from 'react'

let lockCount = 0
let savedScrollY = 0
let originalBodyStyles = {}
let originalHtmlStyles = {}

export function lockBodyScroll() {
  if (typeof document === 'undefined') return

  if (lockCount === 0) {
    savedScrollY = window.scrollY

    const body = document.body
    const html = document.documentElement

    originalBodyStyles = {
      overflow: body.style.overflow,
      position: body.style.position,
      top:      body.style.top,
      left:     body.style.left,
      right:    body.style.right,
      width:    body.style.width,
    }
    originalHtmlStyles = {
      overflow: html.style.overflow,
    }

    const scrollbarWidth = window.innerWidth - html.clientWidth
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    body.style.overflow  = 'hidden'
    body.style.position  = 'fixed'
    body.style.top       = `-${savedScrollY}px`
    body.style.left      = '0'
    body.style.right     = '0'
    body.style.width     = '100%'

    html.style.overflow  = 'hidden'
  }
  lockCount += 1
}

export function unlockBodyScroll() {
  if (typeof document === 'undefined') return

  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0) {
    const body = document.body
    const html = document.documentElement

    Object.assign(body.style, originalBodyStyles)
    html.style.overflow = originalHtmlStyles.overflow

    body.style.paddingRight = ''

    window.scrollTo({ top: savedScrollY, behavior: 'instant' })
  }
}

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
