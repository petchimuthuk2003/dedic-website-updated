import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/session';
import { exchangeGoogleCode, googleConfigured } from '@/lib/google';

function appUrl(path: string) {
  const base = process.env.NEXT_PUBLIC_APP_URL || 'https://courses.dedicinfotech.com';
  return new URL(path, base);
}

export async function GET(req: Request) {
  if (!googleConfigured()) {
    return NextResponse.redirect(appUrl('/login?error=google_not_configured'));
  }

  const url = new URL(req.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const oauthError = url.searchParams.get('error');

  const cookieStore = await cookies();
  const expectedState = cookieStore.get('google_oauth_state')?.value;
  const next = cookieStore.get('google_oauth_next')?.value || '/dashboard';

  cookieStore.delete('google_oauth_state');
  cookieStore.delete('google_oauth_next');

  if (oauthError) {
    return NextResponse.redirect(appUrl(`/login?error=${encodeURIComponent(oauthError)}`));
  }

  if (!code || !state || !expectedState || state !== expectedState) {
    return NextResponse.redirect(appUrl('/login?error=invalid_oauth_state'));
  }

  try {
    const profile = await exchangeGoogleCode(code);
    if (!profile.emailVerified) {
      return NextResponse.redirect(appUrl('/login?error=email_not_verified'));
    }

    let user =
      (await prisma.user.findUnique({ where: { googleId: profile.googleId } })) ||
      (await prisma.user.findUnique({ where: { email: profile.email } }));

    if (user) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: {
          googleId: profile.googleId,
          fullName: user.fullName || profile.fullName,
          avatarUrl: profile.avatarUrl || user.avatarUrl,
        },
      });
    } else {
      user = await prisma.user.create({
        data: {
          email: profile.email,
          googleId: profile.googleId,
          fullName: profile.fullName,
          avatarUrl: profile.avatarUrl,
        },
      });
    }

    const session = await getSession();
    session.userId = user.id;
    session.email = user.email;
    session.fullName = user.fullName;
    session.isLoggedIn = true;
    await session.save();

    return NextResponse.redirect(appUrl(next.startsWith('/') ? next : '/dashboard'));
  } catch (e) {
    console.error('Google OAuth callback failed', e);
    return NextResponse.redirect(appUrl('/login?error=google_failed'));
  }
}
