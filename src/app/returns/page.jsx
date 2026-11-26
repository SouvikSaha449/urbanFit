import { Suspense } from 'react'
import RouteLoader from '@/components/ui/RouteLoader'
import ReturnsPage from '@/views/ReturnsPage'

export const metadata = {
  "title": "Returns & Exchanges",
  "description": "30-day hassle-free doorstep returns and exchanges on UrbanFit orders."
}

export default function Page() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <ReturnsPage />
    </Suspense>
  )
}
