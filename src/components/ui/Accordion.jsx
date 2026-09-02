import { useState } from 'react'

/**
 * Accordion — Expandable Content Disclosure Primitive
 *
 * @param {Array<{ id?: string, title: string, content: React.ReactNode, icon?: string, defaultOpen?: boolean }>} items
 * @param {boolean} [allowMultiple=false] - Whether multiple items can be open at once
 * @param {'bordered'|'separated'|'minimal'} [variant='bordered']
 */
export default function Accordion({
  items = [],
  allowMultiple = false,
  variant = 'bordered',
  className = '',
}) {
  const [openIds, setOpenIds] = useState(() => {
    const initial = items
      .map((item, idx) => (item.defaultOpen ? item.id ?? idx : null))
      .filter((id) => id !== null)
    return initial
  })

  function toggleItem(id) {
    setOpenIds((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id)
      }
      return allowMultiple ? [...current, id] : [id]
    })
  }

  const containerStyles = {
    bordered: 'divide-y divide-[#efe4dc] rounded-[20px] border border-[#efe4dc] bg-white overflow-hidden',
    separated: 'space-y-3',
    minimal: 'divide-y divide-[#efe4dc]',
  }

  return (
    <div className={`${containerStyles[variant] || containerStyles.bordered} ${className}`}>
      {items.map((item, idx) => {
        const itemId = item.id ?? idx
        const isOpen = openIds.includes(itemId)

        return (
          <div
            key={itemId}
            className={
              variant === 'separated'
                ? 'rounded-[16px] border border-[#efe4dc] bg-white overflow-hidden transition-all'
                : ''
            }
          >
            <button
              type="button"
              onClick={() => toggleItem(itemId)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between px-5 py-4 text-left transition hover:bg-[#fffaf7] cursor-pointer"
            >
              <div className="flex items-center gap-3">
                {item.icon && (
                  <i className={`fa-solid ${item.icon} text-xs text-[#b0875a] shrink-0`} />
                )}
                <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-[#1c1713]">
                  {item.title}
                </span>
              </div>
              <i
                className={`fa-solid fa-chevron-down text-xs text-[#8a807a] transition-transform duration-300 ${
                  isOpen ? 'rotate-180 text-[#1c1713]' : ''
                }`}
              />
            </button>

            {/* Collapsible Content */}
            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm leading-relaxed text-[#5d534f]">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
