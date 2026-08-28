import { NextResponse } from 'next/server'

// Next.js 16 renamed `middleware.js` to `proxy.js` (and the exported
// `middleware` function to `proxy`) to make the network boundary explicit.
export function proxy(request) {
  const { pathname } = request.nextUrl

  if (pathname === '/api/middleware-demo') {
    const response = NextResponse.next()

    // SAFE — non-sensitive, fine to expose in a response header.
    response.headers.set('x-demo-site-name', process.env.NEXT_PUBLIC_SITE_NAME || '')
    response.headers.set('x-demo-request-id', crypto.randomUUID())

    // DANGER — intentionally leaking a secret through a response header,
    // for this teaching demo only. Response headers are exactly as public
    // as a response body: visible in DevTools, curl -I, and any proxy or
    // logging tool sitting between your app and the internet.
    response.headers.set('x-demo-danger-leak', process.env.STRIPE_SECRET_KEY || '')

    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/api/middleware-demo'],
}
