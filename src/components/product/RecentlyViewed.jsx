import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import SectionHeading from '@/components/ui/SectionHeading'
import { fetchProducts } from '@/data/products'
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed'

export function recordRecentlyViewed(productId) {
  try {
    const raw = window.localStorage.getItem('urbanfit_recently_viewed_ids')
    const existing = raw ? JSON.parse(raw) : []
    const updated = [productId, ...existing.filter((id) => String(id) !== String(productId))].slice(0, 8)
    window.localStorage.setItem('urbanfit_recently_viewed_ids', JSON.stringify(updated))
  } catch {}
}

export default function RecentlyViewed({ currentProductId }) {
  const [recentProducts, setRecentProducts] = useState([])

  useEffect(() => {
    let isMounted = true

    async function loadRecent() {
      try {
        const raw = window.localStorage.getItem('urbanfit_recently_viewed_ids')
        const ids = raw ? JSON.parse(raw) : []
        const filteredIds = ids.filter((id) => String(id) !== String(currentProductId)).slice(0, 4)

        if (filteredIds.length === 0) {
          if (isMounted) setRecentProducts([])
          return
        }

        const all = await fetchProducts()
        const matched = filteredIds
          .map((id) => all.find((p) => String(p.id) === String(id)))
          .filter(Boolean)

        if (isMounted) setRecentProducts(matched)
      } catch {
        if (isMounted) setRecentProducts([])
      }
    }

    loadRecent()
    return () => {
      isMounted = false
    }
  }, [currentProductId])

  if (recentProducts.length === 0) return null

  return (
    <section className="mt-14 sm:mt-16 border-t border-[#efe4dc] pt-12 max-w-6xl mx-auto">
      <div className="mb-6 flex items-end justify-between gap-4">
        <SectionHeading label="Your browsing history" title="Recently viewed" />
      </div>

      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {recentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
