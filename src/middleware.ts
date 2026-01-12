import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { auth } from '@/lib/auth';

export async function middleware(request: NextRequest) {
    const session = await auth();
    const { pathname } = request.nextUrl;

    // Protect /dashboard and /book routes (require authenticated user)
    if (pathname.startsWith('/dashboard') || pathname.startsWith('/book') || pathname.startsWith('/appointments')) {
        if (!session) {
            const url = new URL('/auth/login', request.url);
            url.searchParams.set('callbackUrl', pathname);
            return NextResponse.redirect(url);
        }
    }

    // Protect /admin routes (require admin role)
    if (pathname.startsWith('/admin')) {
        if (!session) {
            const url = new URL('/auth/login', request.url);
            url.searchParams.set('callbackUrl', pathname);
            return NextResponse.redirect(url);
        }

        if (session.user?.role !== 'ADMIN') {
            return NextResponse.redirect(new URL('/dashboard', request.url));
        }
    }

    // Redirect logged-in users away from auth pages
    if (pathname.startsWith('/auth/') && session) {
        const role = session.user?.role;
        const redirectUrl = role === 'ADMIN' ? '/admin' : '/dashboard';
        return NextResponse.redirect(new URL(redirectUrl, request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/book/:path*', '/appointments/:path*', '/admin/:path*', '/auth/:path*'],
};
