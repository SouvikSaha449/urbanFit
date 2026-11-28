import { Suspense } from 'react'
import RouteLoader from '@/components/ui/RouteLoader'
import AuthPage from '@/views/AuthPage'

export const metadata = {
  "title": "Create Account",
  "robots": {
    "index": false
  }
}

export default function Page() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <AuthPage />
    </Suspense>
  )
}
