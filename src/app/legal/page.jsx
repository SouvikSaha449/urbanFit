import { Suspense } from 'react'
import RouteLoader from '@/components/ui/RouteLoader'
import LegalPage from '@/views/LegalPage'

export const metadata = {
  "title": "Legal & Policies",
  "description": "UrbanFit privacy policy, terms of service, and shipping policies."
}

export default function Page() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <LegalPage />
    </Suspense>
  )
}
