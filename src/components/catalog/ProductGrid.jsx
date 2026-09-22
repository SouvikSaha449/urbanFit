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
import { scoreProduct } from '../../utils/searchEngine'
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

  const groupParam = searchParams.get('group')?.toLowerCase()

  // Base products strictly scoped to gender group if ?group= is provided
  const scopedProducts = useMemo(() => {
    if (!groupParam) return allProducts
    return allProducts.filter((p) => p.group?.toLowerCase() === groupParam)
  }, [allProducts, groupParam])

  const filteredProducts = useMemo(() => {
    const q = query.trim()
    const scope = Array.isArray(categoryFilter)
      ? new Set(categoryFilter)
      : categoryFilter ? new Set([categoryFilter]) : null
    const catScope = filters.category ? new Set([filters.category]) : scope

    const matchesWithScore = []

    for (const p of scopedProducts) {
      if (catScope && !catScope.has(p.category)) continue
      if (p.price > filters.maxPrice) continue
      if (p.price < filters.minPrice) continue
      if (filters.colors.length > 0 && !p.colors?.some((c) => filters.colors.includes(c))) continue
      if (filters.inStockOnly && p.stock === 0) continue
      if (filters.minDiscount > 0) {
        const discountPct = p.originalPrice > p.price
          ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
          : 0
        if (discountPct < filters.minDiscount) continue
      }

      let searchScore = 0
      if (q) {
        searchScore = scoreProduct(p, q)
        if (searchScore <= 0) continue
      }

      matchesWithScore.push({ product: p, score: searchScore })
    }

    matchesWithScore.sort((a, b) => {
      if (sortBy === 'low-to-high') return a.product.price - b.product.price
      if (sortBy === 'high-to-low') return b.product.price - a.product.price
      if (sortBy === 'rating') return (b.product.rating ?? 0) - (a.product.rating ?? 0)
      if (q && a.score !== b.score) return b.score - a.score
      return (b.product.reviews ?? 0) - (a.product.reviews ?? 0)
    })

    return matchesWithScore.map((m) => m.product)
  }, [scopedProducts, categoryFilter, query, filters, sortBy])

  const activeFilterCount = getActiveFilterCount(filters)

  const { visibleItems, hasMore, sentinelRef, loadMore, loadedCount, totalCount } = useInfiniteBatch(filteredProducts, {
    initialBatch: 8,
    batchSize: 6,
  })

  if (loading) return <GridSkeleton />

  const gridClasses = gridMode === 'large'
    ? 'grid grid-cols-1 gap-y-10 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-x-6'
    : 'grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 sm:gap-y-10 md:grid-cols-3 md:gap-x-5 lg:grid-cols-3 xl:grid-cols-4'

  const progressPct = totalCount > 0 ? Math.round((loadedCount / totalCount) * 100) : 100

  return (
    <div>
      <CatalogTopBar
        count={filteredProducts.length}
        label={query.trim() ? 'All products' : displayLabel}
        sortBy={sortBy}
        setSortBy={setSortBy}
        hasFilters={activeFilterCount > 0 || sortBy !== 'featured'}
        onClearFilters={clearAllFilters}
        onOpenMobileFilters={() => setMobileFiltersOpen(true)}
        filterCount={activeFilterCount + (sortBy !== 'featured' ? 1 : 0)}
        gridMode={gridMode}
        setGridMode={setGridMode}
      />

      <ActiveFilterPills
        filters={filters}
        setFilters={setFilters}
        sortBy={sortBy}
        setSortBy={setSortBy}
        onClearAll={clearAllFilters}
      />

      <div className="flex gap-6 sm:gap-8">
        {/* Filter Sidebar — visible from md (768px tablet) upward */}
        <aside className="hidden w-52 shrink-0 md:block lg:w-56">
          <div className="sticky top-28 rounded-[20px] border border-[#efe4dc] bg-[#fffaf7] p-4 sm:p-5">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#1c1713]">Filters</p>
            <FilterSidebar
              allProducts={scopedProducts}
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

              {/* Progress & Load More Section */}
              <div className="pt-10 pb-6 flex flex-col items-center gap-3.5 text-center">
                <p className="text-xs font-semibold text-[#8a807a]">
                  You&apos;ve viewed <span className="font-bold text-[#1c1713]">{loadedCount}</span> of <span className="font-bold text-[#1c1713]">{totalCount}</span> pieces
                </p>
                <div className="h-1 w-48 rounded-full bg-[#efe4dc] overflow-hidden">
                  <div
                    className="h-full bg-[#1c1713] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                {hasMore ? (
                  <div className="flex flex-col items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={loadMore}
                      className="inline-flex items-center gap-2 rounded-full border border-[#1c1713] bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#1c1713] hover:bg-[#1c1713] hover:text-white transition shadow-2xs cursor-pointer active:scale-95"
                    >
                      <i className="fa-solid fa-arrow-down text-[10px]" />
                      <span>Load More Pieces</span>
                    </button>
                    {/* Intersection Sentinel */}
                    <div ref={sentinelRef} className="h-4 w-full" />
                  </div>
                ) : (
                  totalCount > 8 && (
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a807a] pt-2">
                      All pieces loaded
                    </p>
                  )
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
        allProducts={scopedProducts}
        filters={filters}
        setFilters={setFilters}
        categoryFilter={categoryFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
    </div>
  )
}
