import { Suspense } from 'react'
import RouteLoader from '@/components/ui/RouteLoader'
import CatalogPage from '@/views/CatalogPage'

export const metadata = {
  "title": "Shop Collection",
  "description": "Explore UrbanFit menswear, womenswear, linen shirts, dresses, and everyday essentials."
}

export default function Page() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <CatalogPage />
    </Suspense>
  )
}
