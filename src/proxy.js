import { NextResponse } from 'next/server'

const PROTECTED_PATHS = ['/profile', '/orders']

export function proxy(request) {
  const { pathname } = request.nextUrl
  const isProtected = PROTECTED_PATHS.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  )

  if (!isProtected) {
    return NextResponse.next()
  }

  const hasSession = request.cookies.get('urbanfit_session')?.value === '1'
  if (!hasSession) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/profile/:path*', '/orders/:path*'],
}
