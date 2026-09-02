import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useScrollLock } from '../../utils/scrollLock'

/**
 * BaseDrawer — Reusable Slide-Over Panel Primitive
 *
 * Rendered via createPortal to document.body.
 *
 * Handles:
 * 1. Background Scroll Lock with useScrollLock
 * 2. Escape key dismissal
 * 3. Animated backdrop
 * 4. Slide transitions from right (cart), left (nav), or bottom (filters)
 * 5. Accessible header & close button
 *
 * @param {boolean} isOpen
 * @param {Function} onClose
 * @param {'left'|'right'|'bottom'} [side='right']
 * @param {string} [title]
 * @param {React.ReactNode} [badge]
 * @param {string} [maxWidth='max-w-md']
 */
export default function BaseDrawer({
  isOpen,
  onClose,
  side = 'right',
  title,
  badge,
  children,
  maxWidth = 'max-w-md',
  panelClassName = '',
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

  // Slide directional transforms
  const transformMap = {
    right: isOpen ? 'translate-x-0' : 'translate-x-full',
    left: isOpen ? 'translate-x-0' : '-translate-x-full',
    bottom: isOpen ? 'translate-y-0' : 'translate-y-full',
  }

  // Positioning & Rounded corners
  const positionMap = {
    right: `right-0 top-0 h-full w-full ${maxWidth} sm:rounded-l-[28px]`,
    left: `left-0 top-0 h-full w-full ${maxWidth} sm:rounded-r-[28px]`,
    bottom: 'inset-x-0 bottom-0 max-h-[88vh] rounded-t-[28px]',
  }

  const drawerNode = (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[1100] bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={title || 'Slide panel'}
        className={`fixed z-[1101] flex flex-col bg-[#fffaf7] shadow-2xl transition-transform duration-300 ease-out overflow-hidden ${
          positionMap[side]
        } ${transformMap[side]} ${panelClassName}`}
      >
        {/* Header if title provided */}
        {(title || badge) && (
          <div className="flex items-center justify-between border-b border-[#efe4dc] px-6 py-4.5 bg-white shrink-0">
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-bold uppercase tracking-[0.14em] text-[#1c1713]">
                {title}
              </h2>
              {badge}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#efe4dc] text-[#8a807a] transition hover:border-[#b0875a] hover:text-[#1c1713] cursor-pointer"
              aria-label="Close panel"
            >
              <i className="fa-solid fa-xmark text-sm" />
            </button>
          </div>
        )}

        {/* Content */}
        {children}
      </aside>
    </>
  )

  return typeof document !== 'undefined'
    ? createPortal(drawerNode, document.body)
    : drawerNode
}
