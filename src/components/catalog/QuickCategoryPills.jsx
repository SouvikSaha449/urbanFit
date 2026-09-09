import { Link, useSearchParams } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'

const CATEGORY_TABS = [
  { label: 'All Items', to: '/products' },
  { label: 'Women', to: '/products?group=women', match: 'women' },
  { label: 'Men', to: '/products?group=men', match: 'men' },
  { label: 'Linen Shirts', to: '/products?category=mens-shirts', match: 'mens-shirts' },
  { label: 'Dresses', to: '/products?category=womens-dresses', match: 'womens-dresses' },
  { label: 'Trousers', to: '/products?category=mens-pants', match: 'mens-pants' },
  { label: 'Sale Archive', to: '/products?discount=true', match: 'discount' }
]

export default function QuickCategoryPills() {
  const [searchParams] = useSearchParams()
  const currentGroup = searchParams.get('group')?.toLowerCase()
  const currentCat = searchParams.get('category')?.toLowerCase()
  const isDiscount = searchParams.get('discount')

  // Scroll-up sticky: hide on scroll down, show on scroll up
  const [visible, setVisible] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    function handleScroll() {
      const currentY = window.scrollY
      if (currentY < 60) {
        setVisible(true) // always show near top
      } else if (currentY > lastScrollY.current) {
        setVisible(false) // scrolling down → hide
      } else {
        setVisible(true)  // scrolling up → show
      }
      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function isActive(tab) {
    if (!tab.match && !currentGroup && !currentCat && !isDiscount) return true
    if (tab.match === 'women' && currentGroup === 'women') return true
    if (tab.match === 'men' && currentGroup === 'men') return true
    if (tab.match === 'mens-shirts' && currentCat === 'mens-shirts') return true
    if (tab.match === 'womens-dresses' && currentCat === 'womens-dresses') return true
    if (tab.match === 'mens-pants' && currentCat === 'mens-pants') return true
    if (tab.match === 'discount' && isDiscount) return true
    return false
  }

  return (
    <div
      className={`
        sticky top-0 z-40 bg-white border-b border-[#efe4dc] mb-0
        transition-transform duration-300
        sm:static sm:mb-6 sm:bg-transparent sm:border-none sm:z-auto sm:translate-y-0
        ${visible ? 'translate-y-0' : '-translate-y-full'}
      `}
    >
      <div className="w-full overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-0 sm:gap-3 min-w-max sm:justify-center px-2 sm:px-0">
          {CATEGORY_TABS.map((tab, idx) => {
            const active = isActive(tab)
            return (
              <Link
                key={idx}
                to={tab.to}
                className={`
                  relative py-3 px-4 text-[11px] font-bold uppercase tracking-[0.1em] whitespace-nowrap transition-all duration-200 cursor-pointer
                  sm:rounded-full sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.12em] sm:shadow-2xs
                  ${active
                    ? 'text-[#1c1713] sm:bg-[#1c1713] sm:text-white sm:ring-1 sm:ring-[#1c1713]'
                    : 'text-[#8a807a] sm:border sm:border-[#efe4dc] sm:bg-white sm:text-[#5d534f] hover:text-[#1c1713] sm:hover:border-[#b0875a] sm:hover:bg-[#fffaf7] sm:hover:text-[#1c1713]'
                  }
                `}
              >
                {tab.label}
                {/* Mobile underline indicator */}
                {active && (
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#1c1713] sm:hidden" />
                )}
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
