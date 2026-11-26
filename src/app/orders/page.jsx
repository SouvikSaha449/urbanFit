import { Suspense } from 'react'
import RouteLoader from '@/components/ui/RouteLoader'
import ProfilePage from '@/views/ProfilePage'

export const metadata = {
  "title": "My Orders",
  "robots": {
    "index": false
  }
}

export default function Page() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <ProfilePage />
    </Suspense>
  )
}
