import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useScrollLock } from '@/utils/scrollLock'

export default function BaseModal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-lg',
  showClose = true,
  hideHeader = false,
  panelClassName = '',
  zIndex = 'z-[1200]',
}) {
  useScrollLock(isOpen)

  const overlayRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  useEffect(() => {
    if (!isOpen) return
    const el = overlayRef.current
    if (!el) return
    const prevent = (e) => e.preventDefault()
    el.addEventListener('touchmove', prevent, { passive: false })
    return () => el.removeEventListener('touchmove', prevent)
  }, [isOpen])

  if (!isOpen) return null

  const modalNode = (
    <div ref={overlayRef} className={`fixed inset-0 ${zIndex} flex items-end sm:items-center justify-center p-0 sm:p-4`}>

      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={title || 'Modal Dialog'}
        className={`relative w-full ${maxWidth} overflow-hidden rounded-t-[28px] sm:rounded-[24px] border-t sm:border border-[#efe4dc] bg-white p-5 sm:p-6 shadow-2xl animate-in slide-in-from-bottom-6 sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-200 h-[100dvh] sm:h-auto sm:max-h-[88vh] overflow-y-auto ${panelClassName}`}
      >

        <div className="sm:hidden flex justify-center pb-2 pt-0 -mt-1">
          <div className="h-1 w-10 rounded-full bg-[#d9cdc4]" />
        </div>

        {!hideHeader && (title || subtitle || showClose) && (
          <div className="flex items-start justify-between border-b border-[#efe4dc] pb-3 mb-4">
            <div className="min-w-0 flex-1 pr-2">
              {subtitle && (
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">
                  {subtitle}
                </p>
              )}
              {title && (
                <h3 className="mt-0.5 text-base sm:text-lg font-bold uppercase tracking-[0.08em] text-[#1c1713] truncate">
                  {title}
                </h3>
              )}
            </div>
            {showClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#efe4dc] text-[#8a807a] hover:border-[#b0875a] hover:text-[#1c1713] transition cursor-pointer shrink-0"
              >
                ✕
              </button>
            )}
          </div>
        )}

        {children}
      </div>
    </div>
  )

  return typeof document !== 'undefined'
    ? createPortal(modalNode, document.body)
    : modalNode
}
