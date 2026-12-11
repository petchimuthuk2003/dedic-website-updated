import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import crypto from 'crypto';
import { buildGoogleAuthUrl, googleConfigured } from '@/lib/google';

export async function GET(req: Request) {
  if (!googleConfigured()) {
    return NextResponse.redirect(
      new URL('/login?error=google_not_configured', process.env.NEXT_PUBLIC_APP_URL || req.url)
    );
  }

  const url = new URL(req.url);
  const next = url.searchParams.get('next') || '/dashboard';
  const state = crypto.randomBytes(16).toString('hex');

  const cookieStore = await cookies();
  cookieStore.set('google_oauth_state', state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 600,
  });
  cookieStore.set('google_oauth_next', next.startsWith('/') ? next : '/dashboard', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 600,
  });

  return NextResponse.redirect(buildGoogleAuthUrl(state));
}
