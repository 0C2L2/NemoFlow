import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    // Check for token in cookies
    const token = request.cookies.get('token')?.value

    // Paths to protect
    const protectedPaths = ['/dashboard', '/admin']
    const isProtected = protectedPaths.some(path => request.nextUrl.pathname.startsWith(path))

    if (isProtected && !token) {
        const url = new URL('/login', request.url)
        return NextResponse.redirect(url)
    }

    // Paths to redirect if already logged in (optional)
    const authPaths = ['/login', '/register']
    const isAuthPage = authPaths.some(path => request.nextUrl.pathname.startsWith(path))

    if (isAuthPage && token) {
        const url = new URL('/dashboard', request.url)
        return NextResponse.redirect(url)
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/dashboard/:path*', '/admin/:path*', '/login', '/register'],
}
