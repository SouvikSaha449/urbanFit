import { Suspense } from 'react'
import RouteLoader from '@/components/ui/RouteLoader'
import AuthPage from '@/views/AuthPage'

export const metadata = {
  "title": "Sign In",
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
