import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useScrollLock } from '../../utils/scrollLock'

/**
 * BaseModal — Industry Standard Headless/Compound Modal Shell
 *
 * Rendered via createPortal to document.body to guarantee immunity against
 * parent transform, overflow, or z-index clipping contexts.
 *
 * Handles:
 * 1. Background Scroll Lock via ref-counted useScrollLock
 * 2. Escape key dismissal
 * 3. Animated backdrop with blur
 * 4. Dialog surface with zoom-in animations & responsive clamping
 * 5. Optional unified header (title, subtitle, close button)
 * 6. Children slot for domain-specific feature logic & forms
 */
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

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const modalNode = (
    <div className={`fixed inset-0 ${zIndex} flex items-end sm:items-center justify-center p-0 sm:p-4`}>
      {/* 1. Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 2. Dialog Surface (Bottom sheet on mobile, centered modal on desktop) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title || 'Modal Dialog'}
        className={`relative w-full ${maxWidth} overflow-hidden rounded-t-[28px] sm:rounded-[24px] border-t sm:border border-[#efe4dc] bg-white p-5 sm:p-6 shadow-2xl animate-in slide-in-from-bottom-6 sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-200 max-h-[88vh] overflow-y-auto ${panelClassName}`}
      >
        {/* Mobile Pull Indicator */}
        <div className="sm:hidden flex justify-center pb-2 pt-0 -mt-1">
          <div className="h-1 w-10 rounded-full bg-[#d9cdc4]" />
        </div>
        {/* Unified Header */}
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

        {/* 3. Feature Content Slot */}
        {children}
      </div>
    </div>
  )

  return typeof document !== 'undefined'
    ? createPortal(modalNode, document.body)
    : modalNode
}
