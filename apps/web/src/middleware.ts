import { NextResponse, type NextRequest } from 'next/server'

// /dashboard is private: HTTP Basic auth with DASHBOARD_PASSWORD (user: admin).
// If DASHBOARD_PASSWORD is unset the route does not exist (404).
export function middleware(req: NextRequest) {
  const pass = process.env.DASHBOARD_PASSWORD
  if (!pass) return new NextResponse('Not found', { status: 404 })
  const h = req.headers.get('authorization') ?? ''
  if (h.startsWith('Basic ')) {
    const [u, ...p] = atob(h.slice(6)).split(':')
    if (u === 'admin' && p.join(':') === pass) return NextResponse.next()
  }
  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="ABH Dashboard"' },
  })
}

export const config = { matcher: ['/dashboard/:path*'] }
