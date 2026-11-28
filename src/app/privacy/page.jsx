import { Suspense } from 'react'
import RouteLoader from '@/components/ui/RouteLoader'
import LegalPage from '@/views/LegalPage'

export const metadata = {
  "title": "Privacy Policy",
  "description": "How UrbanFit collects, uses, and protects your personal information."
}

export default function Page() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <LegalPage />
    </Suspense>
  )
}
