import { Suspense } from 'react'
import RouteLoader from '@/components/ui/RouteLoader'
import LegalPage from '@/views/LegalPage'

export const metadata = {
  "title": "Terms of Service",
  "description": "Terms and conditions for shopping on UrbanFit."
}

export default function Page() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <LegalPage />
    </Suspense>
  )
}
