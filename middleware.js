import { NextResponse } from 'next/server';
import { COOKIE, expectedToken, safeEqual } from './lib/auth';

export async function middleware(req) {
  const { pathname } = req.nextUrl;
  if (pathname === '/login' || pathname.startsWith('/api/login')) return NextResponse.next();

  const token = req.cookies.get(COOKIE)?.value || '';
  const expected = await expectedToken();
  if (expected && safeEqual(token, expected)) return NextResponse.next();

  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  }
  const url = req.nextUrl.clone();
  url.pathname = '/login';
  url.search = '';
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.svg|robots.txt|tts/).*)'],
};
