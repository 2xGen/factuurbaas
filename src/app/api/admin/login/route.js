import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE,
  adminCookieOptions,
  adminSessionToken,
  getAdminPassword,
  passwordMatches,
} from '@/lib/adminAuth';
import { checkAdminLoginRateLimit, clearAdminLoginRateLimit } from '@/lib/adminRateLimit';

export async function POST(request) {
  if (!getAdminPassword()) {
    return NextResponse.json(
      { error: 'Admin login is not configured (ADMIN_PASSWORD).' },
      { status: 503 }
    );
  }

  const rate = checkAdminLoginRateLimit(request);
  if (!rate.ok) {
    return NextResponse.json(
      { error: 'Te veel pogingen. Probeer later opnieuw.' },
      {
        status: 429,
        headers: { 'Retry-After': String(rate.retryAfterSec) },
      }
    );
  }

  let password = '';
  try {
    const body = await request.json();
    password = body?.password ?? '';
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  if (!passwordMatches(password)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  clearAdminLoginRateLimit(request);
  const token = adminSessionToken();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, token, adminCookieOptions());
  return res;
}
