import { Link } from 'react-router-dom'
import { useCategories } from '../../contexts/CategoryContext'
import { categoryGroups } from '../../data/categoryGroups'

export default function NavLinks() {
  const { loading } = useCategories()

  const allGroups = [
    { label: 'NEW IN', href: '/products' },
    ...categoryGroups.map((group) => ({
      label: group.label.toUpperCase(),
      href: group.label.toLowerCase() === 'sale' ? '/products?discount=true' : `/products?group=${group.label.toLowerCase()}`
    })),
    { label: 'SHOP ALL', href: '/products' }
  ]
  const skeletonWidths = [50, 40, 50, 40, 40]

  return (
    <div className="ml-4 xl:ml-8 hidden h-full items-center gap-3 xl:gap-6 lg:flex shrink-0">
      {loading ? (
        <div className="flex gap-3 xl:gap-6 items-center h-full">
          {skeletonWidths.map((w, i) => (
            <div
              key={i}
              className="animate-pulse bg-brand-border h-4 rounded-full"
              style={{ width: `${w}px` }}
            />
          ))}
        </div>
      ) : (
        <>
          {allGroups.map((group) => {
            const isSale = group.label === 'SALE'

            return (
              <div key={group.label} className="group flex items-center h-full">
                <Link
                  to={group.href}
                  className={`relative flex items-center rounded py-3 font-sans text-[11px] xl:text-xs font-semibold uppercase tracking-[0.08em] xl:tracking-[0.12em] no-underline transition-colors focus-visible:outline-2 focus-visible:outline-brand-gold focus-visible:outline-offset-4 ${
                    isSale
                      ? 'text-brand-muted hover:text-brand-gold'
                      : 'text-brand-muted hover:text-brand-light'
                  }`}
                >
                  {group.label}
                  <span className="absolute bottom-0 left-0 h-0.75 w-full bg-brand-gold hidden group-hover:block" />
                </Link>
              </div>
            )
          })}
        </>
      )}
    </div>
  )
}
