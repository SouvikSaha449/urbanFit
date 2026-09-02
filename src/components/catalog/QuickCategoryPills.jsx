import { Link, useSearchParams } from 'react-router-dom'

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
    <div className="mb-6 sm:mb-8 w-full overflow-x-auto no-scrollbar pb-1">
      <div className="flex items-center gap-2 sm:gap-3 min-w-max justify-start sm:justify-center">
        {CATEGORY_TABS.map((tab, idx) => {
          const active = isActive(tab)
          return (
            <Link
              key={idx}
              to={tab.to}
              className={`rounded-full px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] transition-all duration-200 cursor-pointer shadow-2xs whitespace-nowrap ${
                active
                  ? 'bg-[#1c1713] text-white shadow-sm ring-1 ring-[#1c1713]'
                  : 'border border-[#efe4dc] bg-white text-[#5d534f] hover:border-[#b0875a] hover:bg-[#fffaf7] hover:text-[#1c1713]'
              }`}
            >
              {tab.label}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
