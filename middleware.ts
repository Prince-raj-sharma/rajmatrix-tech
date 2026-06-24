import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/auth';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('token')?.value;
  const user = token ? verifyToken(token) : null;

  // === AUTH REQUIRED ===
  if (pathname.startsWith('/dashboard') || 
      pathname.startsWith('/payments') ||
      pathname.match(/^\/(courses|store)\/[^/]+$/)) {
    if (!user) {
      const url = new URL('/login', request.url);
      url.searchParams.set('redirect', pathname);
      return NextResponse.redirect(url);
    }
  }

  // === ADMIN ONLY ===
  // === ADMIN ONLY ===
  if (
    pathname.startsWith('/admin') &&
    pathname !== '/admin/login'
  ) {
    if (!user || user.role !== 'admin') {
      return NextResponse.redirect(
        new URL('/admin/login', request.url)
      );
    }
  }

  // === API PROTECTION ===
  if (pathname.startsWith('/api/')) {
    // Admin APIs
    if (pathname.includes('/admin/')) {
      if (!user || user.role !== 'admin') {
        return NextResponse.json({ success: false, error: 'Admin access required' }, { status: 403 });
      }
    }

    // Payment + progress + content APIs require auth
    if (
      pathname.includes('/payments/') ||
      pathname.includes('/progress') ||
      pathname.includes('/content/') ||
      pathname.match(/\/api\/(courses|pdfs)\/[^/]+$/)
    ) {
      if (!user) {
        return NextResponse.json({ success: false, error: 'Authentication required' }, { status: 401 });
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',
    '/payments/:path*',
    '/(courses|store)/:path*',
    '/api/:path*',
  ],
};
