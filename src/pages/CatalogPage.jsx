import { useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/catalog/ProductGrid'
import QuickCategoryPills from '../components/catalog/QuickCategoryPills'
import PageShell from '../components/ui/PageShell'
import PageHeaderNav from '../components/ui/PageHeaderNav'
import { categoryGroups } from '../data/categoryGroups'
import { useSearch } from '../contexts/SearchContext'

export default function CatalogPage() {
  const [searchParams] = useSearchParams()
  const { query, setQuery } = useSearch()
  const searchQuery = searchParams.get('search') ?? ''
  const categoryParam = searchParams.get('category')
  const groupParam = searchParams.get('group')
  const isDiscount = searchParams.get('discount')

  useEffect(() => {
    setQuery(searchQuery)
  }, [searchQuery, setQuery])

  const categoryFilter = useMemo(() => {
    if (categoryParam) return categoryParam
    if (groupParam) {
      const match = categoryGroups.find((item) => item.label.toLowerCase() === groupParam.toLowerCase())
      return match ? match.slugs : null
    }
    return null
  }, [categoryParam, groupParam])

  // Compute elegant, human-readable editorial titles & descriptions
  const { title, subtitle } = useMemo(() => {
    if (searchQuery) {
      return {
        title: `Search: “${searchQuery}”`,
        subtitle: `Showing matching results from our apparel catalog.`
      }
    }
    if (isDiscount) {
      return {
        title: 'Private Sale Edit',
        subtitle: 'Curated seasonal markdowns on elevated essentials.'
      }
    }
    if (groupParam?.toLowerCase() === 'women') {
      return {
        title: "Women's Collection",
        subtitle: 'Sculpted dresses, linen layers, and relaxed silhouettes for daily wear.'
      }
    }
    if (groupParam?.toLowerCase() === 'men') {
      return {
        title: "Men's Collection",
        subtitle: 'Tailored linen shirts, breathable trousers, and polished menswear.'
      }
    }
    if (categoryParam === 'mens-shirts') {
      return {
        title: 'Linen Shirts & Tops',
        subtitle: '100% pure European linen shirts engineered for warm-weather ease.'
      }
    }
    if (categoryParam === 'womens-dresses') {
      return {
        title: 'Dresses & Jumpsuits',
        subtitle: 'Fluid draping, breathable weaves, and versatile day-to-night styling.'
      }
    }
    if (categoryParam === 'mens-pants') {
      return {
        title: 'Tailored Trousers & Pants',
        subtitle: 'Structured comfort with pleated fronts and drawstring adjustments.'
      }
    }
    return {
      title: 'Curated Essentials',
      subtitle: 'Premium everyday apparel crafted from organic cotton and European linen.'
    }
  }, [searchQuery, isDiscount, groupParam, categoryParam])

  return (
    <PageShell py="py-3 sm:py-6 md:py-8">
      {/* Back Button & Breadcrumbs — desktop only */}
      <div className="hidden sm:block">
        <PageHeaderNav
          backTo="/"
          backLabel="Back to Home"
          className="mb-4 sm:mb-6"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Catalog', href: '/products' },
            ...(title !== 'Curated Essentials' ? [{ label: title }] : [])
          ]}
        />
      </div>

      {/* Editorial Header — compressed on mobile */}
      <div className="mb-3 sm:mb-5 text-center max-w-xl mx-auto">
        <h1 className="text-base sm:text-2xl md:text-3xl font-extrabold uppercase tracking-[0.08em] text-[#1c1713]">
          {title}
        </h1>
        {/* Subtitle hidden on mobile */}
        <p className="hidden sm:block mt-1 text-xs sm:text-[13px] text-[#8a807a]">
          {subtitle}
        </p>
      </div>

      {/* Sub-Category Quick Pills */}
      <QuickCategoryPills />

      {/* Main Product Grid & Filter System */}
      <ProductGrid categoryFilter={categoryFilter} />
    </PageShell>
  )
}
