import { NextResponse } from 'next/server';
import { COOKIE, expectedToken, safeEqual } from '@/lib/auth';

export async function POST(req) {
  let body = {};
  try { body = await req.json(); } catch {}

  const u = process.env.APP_USER;
  const p = process.env.APP_PASSWORD;
  if (!u || !p) {
    return NextResponse.json(
      { error: 'Configure APP_USER e APP_PASSWORD nas variáveis de ambiente da Vercel.' },
      { status: 500 }
    );
  }

  const okUser = safeEqual(String(body.user || '').trim().toLowerCase(), u.trim().toLowerCase());
  const okPass = safeEqual(String(body.password || ''), p);
  if (!(okUser && okPass)) {
    await new Promise((r) => setTimeout(r, 800)); // freia tentativas em sequência
    return NextResponse.json({ error: 'Usuário ou senha incorretos.' }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, await expectedToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
