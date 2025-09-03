import { NextRequest, NextResponse } from 'next/server'
import { getTenantFromPath } from '@/lib/tenant'


export function middleware(req: NextRequest) {
    const pathname = req.nextUrl.pathname
    const tenant = getTenantFromPath(pathname)


    const res = NextResponse.next()
    // expose tenant to server components via header
    res.headers.set('x-tenant-id', tenant)
    // also set a cookie so client-side JavaScript can read it
    res.cookies.set('tenant', tenant, { path: '/' })
    return res
}


export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}