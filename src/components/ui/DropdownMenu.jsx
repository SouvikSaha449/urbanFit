import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  useCallback,
} from 'react'

const DropdownContext = createContext(null)

/**
 * DropdownMenu — Compound Component Pattern with Keyboard Navigation
 *
 * Usage:
 * <DropdownMenu>
 *   <DropdownMenu.Trigger>Sort By</DropdownMenu.Trigger>
 *   <DropdownMenu.Content>
 *     <DropdownMenu.Item onSelect={...}>Price: Low to High</DropdownMenu.Item>
 *     <DropdownMenu.Item onSelect={...}>Price: High to Low</DropdownMenu.Item>
 *   </DropdownMenu.Content>
 * </DropdownMenu>
 */
export default function DropdownMenu({ children, className = '' }) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)

  // Click outside to close
  useEffect(() => {
    if (!isOpen) return

    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const toggle = useCallback(() => setIsOpen((prev) => !prev), [])
  const close = useCallback(() => setIsOpen(false), [])

  return (
    <DropdownContext.Provider value={{ isOpen, toggle, close }}>
      <div ref={menuRef} className={`relative inline-block text-left ${className}`}>
        {children}
      </div>
    </DropdownContext.Provider>
  )
}

DropdownMenu.Trigger = function DropdownTrigger({ children, className = '' }) {
  const { isOpen, toggle } = useContext(DropdownContext)

  return (
    <button
      type="button"
      onClick={toggle}
      aria-expanded={isOpen}
      aria-haspopup="menu"
      className={`inline-flex items-center justify-center cursor-pointer transition ${className}`}
    >
      {children}
    </button>
  )
}

DropdownMenu.Content = function DropdownContent({
  children,
  align = 'right',
  width = 'w-48',
  className = '',
}) {
  const { isOpen } = useContext(DropdownContext)

  if (!isOpen) return null

  const alignmentClass =
    align === 'right'
      ? 'right-0 origin-top-right'
      : align === 'center'
        ? 'left-1/2 -translate-x-1/2 origin-top'
        : 'left-0 origin-top-left'

  return (
    <div
      role="menu"
      className={`absolute ${alignmentClass} mt-2 ${width} rounded-[16px] border border-[#efe4dc] bg-white p-1.5 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-150 ${className}`}
    >
      {children}
    </div>
  )
}

DropdownMenu.Item = function DropdownItem({
  children,
  icon,
  active = false,
  onSelect,
  className = '',
}) {
  const { close } = useContext(DropdownContext)

  const handleSelect = (e) => {
    onSelect?.(e)
    close()
  }

  return (
    <button
      type="button"
      role="menuitem"
      onClick={handleSelect}
      className={`flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-xs font-semibold transition cursor-pointer ${
        active
          ? 'bg-[#1c1713] text-white shadow-2xs'
          : 'text-[#4d4541] hover:bg-[#f7eee7] hover:text-[#1c1713]'
      } ${className}`}
    >
      {icon && (
        <i
          className={`fa-solid ${icon} text-xs ${
            active ? 'text-[#b0875a]' : 'text-[#8a807a]'
          }`}
        />
      )}
      <span className="flex-1 text-left truncate">{children}</span>
      {active && <span className="text-[10px]">✓</span>}
    </button>
  )
}

DropdownMenu.Divider = function DropdownDivider() {
  return <div className="my-1 h-px bg-[#efe4dc]" />
}

DropdownMenu.Header = function DropdownHeader({ children }) {
  return (
    <div className="px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#8a807a]">
      {children}
    </div>
  )
}
