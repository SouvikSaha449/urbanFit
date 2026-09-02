import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useSearch } from '../../contexts/SearchContext'
import ProductCard from '../product/ProductCard'
import FilterSidebar from './FilterSidebar'
import ActiveFilterPills from './ActiveFilterPills'
import CatalogTopBar from './CatalogTopBar'
import CatalogEmptyState from './CatalogEmptyState'
import GridSkeleton from './GridSkeleton'
import MobileFilterDrawer from './MobileFilterDrawer'
import { fetchProducts } from '../../data/products'
import { useScrollLock } from '../../utils/scrollLock'
import { useInfiniteBatch } from '../../hooks/useInfiniteBatch'
import {
  parseFilters,
  buildFilterParams,
  clearFilterParams,
  getActiveFilterCount,
} from './filterUtils'

export default function ProductGrid({ categoryFilter }) {
  const { query } = useSearch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [allProducts, setAllProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [gridMode, setGridMode] = useState('standard')

  const filters = useMemo(() => parseFilters(searchParams), [searchParams])
  const sortBy = searchParams.get('sort') ?? 'featured'

  const displayLabel = Array.isArray(categoryFilter)
    ? categoryFilter.map((c) => c.replaceAll('-', ' ')).join(' / ')
    : typeof categoryFilter === 'string'
      ? categoryFilter.replaceAll('-', ' ')
      : 'All Products'

  useEffect(() => {
    let active = true
    fetchProducts().then((p) => {
      if (active) {
        setAllProducts(p)
        setLoading(false)
      }
    })
    return () => {
      active = false
    }
  }, [])

  useScrollLock(mobileFiltersOpen)

  function setFilters(updater) {
    const next = typeof updater === 'function' ? updater(filters) : updater
    setSearchParams(buildFilterParams(searchParams, next), { replace: true })
  }

  function setSortBy(val) {
    setSearchParams(
      (prev) => {
        const params = new URLSearchParams(prev)
        if (val !== 'featured') params.set('sort', val)
        else params.delete('sort')
        return params
      },
      { replace: true }
    )
  }

  function clearAllFilters() {
    setSearchParams(clearFilterParams(searchParams), { replace: true })
  }

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase()
    const scope = Array.isArray(categoryFilter)
      ? new Set(categoryFilter)
      : categoryFilter ? new Set([categoryFilter]) : null
    const catScope = filters.category ? new Set([filters.category]) : scope

    return allProducts
      .filter((p) => {
        if (catScope && !catScope.has(p.category)) return false
        if (p.price > filters.maxPrice) return false
        if (p.price < filters.minPrice) return false
        if (filters.colors.length > 0 && !p.colors?.some((c) => filters.colors.includes(c))) return false
        if (filters.inStockOnly && p.stock === 0) return false
        if (filters.minDiscount > 0) {
          const discountPct = p.originalPrice > p.price
            ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
            : 0
          if (discountPct < filters.minDiscount) return false
        }
        if (
          q &&
          !`${p.title} ${p.category} ${p.description} ${p.group} ${p.colors?.join(' ')} ${p.features?.join(' ')}`
            .toLowerCase()
            .includes(q)
        )
          return false
        return true
      })
      .sort((a, b) => {
        if (sortBy === 'low-to-high') return a.price - b.price
        if (sortBy === 'high-to-low') return b.price - a.price
        if (sortBy === 'rating') return b.rating - a.rating
        return b.reviews - a.reviews
      })
  }, [allProducts, categoryFilter, query, filters, sortBy])

  const activeFilterCount = getActiveFilterCount(filters)

  const { visibleItems, hasMore, sentinelRef } = useInfiniteBatch(filteredProducts, {
    initialBatch: 8,
    batchSize: 6,
  })

  if (loading) return <GridSkeleton />

  const gridClasses = gridMode === 'large'
    ? 'grid grid-cols-1 gap-y-8 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-x-6'
    : 'grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-4 sm:gap-y-8 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'

  return (
    <div>
      <CatalogTopBar
        count={filteredProducts.length}
        label={query.trim() ? 'All products' : displayLabel}
        sortBy={sortBy}
        setSortBy={setSortBy}
        hasFilters={activeFilterCount > 0}
        onClearFilters={clearAllFilters}
        onOpenMobileFilters={() => setMobileFiltersOpen(true)}
        filterCount={activeFilterCount}
        gridMode={gridMode}
        setGridMode={setGridMode}
      />

      <ActiveFilterPills filters={filters} setFilters={setFilters} />

      <div className="flex gap-6 sm:gap-8">
        {/* Desktop Sticky Sidebar */}
        <aside className="hidden w-52 shrink-0 lg:block xl:w-56">
          <div className="sticky top-28 rounded-[20px] border border-[#efe4dc] bg-[#fffaf7] p-4 sm:p-5">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#1c1713]">Filters</p>
            <FilterSidebar
              allProducts={allProducts}
              filters={filters}
              setFilters={setFilters}
              categoryFilter={categoryFilter}
            />
          </div>
        </aside>

        {/* Product Cards Grid */}
        <div className="min-w-0 flex-1">
          {filteredProducts.length === 0 ? (
            <CatalogEmptyState hasFilters={activeFilterCount > 0} onClear={clearAllFilters} />
          ) : (
            <>
              <div className={gridClasses}>
                {visibleItems.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

              {/* Infinite Scrolling Sentinel */}
              <div ref={sentinelRef} className="py-6 flex justify-center">
                {hasMore && (
                  <div className="flex items-center gap-2 text-xs font-bold text-[#8a807a]">
                    <i className="fa-solid fa-circle-notch fa-spin text-sm text-[#b0875a]" />
                    <span>Loading more styles...</span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mobile Bottom Sheet Drawer */}
      <MobileFilterDrawer
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        allProducts={allProducts}
        filters={filters}
        setFilters={setFilters}
        categoryFilter={categoryFilter}
      />
    </div>
  )
}
