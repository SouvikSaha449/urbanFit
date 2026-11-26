import { Suspense } from 'react'
import RouteLoader from '@/components/ui/RouteLoader'
import TrackOrderPage from '@/views/TrackOrderPage'

export const metadata = {
  "title": "Track Order",
  "description": "Track your UrbanFit shipment status and delivery timeline."
}

export default function Page() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <TrackOrderPage />
    </Suspense>
  )
}
