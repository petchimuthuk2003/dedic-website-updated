import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { publicUser } from '@/lib/auth';
import { getSession } from '@/lib/session';

export async function GET() {
  const session = await getSession();
  if (!session.isLoggedIn || !session.userId) {
    return NextResponse.json({ user: null });
  }

  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user) {
    session.destroy();
    return NextResponse.json({ user: null });
  }

  return NextResponse.json({ user: publicUser(user) });
}

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!session.isLoggedIn || !session.userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const user = await prisma.user.update({
    where: { id: session.userId },
    data: {
      fullName: typeof body.fullName === 'string' ? body.fullName : undefined,
      phone: typeof body.phone === 'string' ? body.phone : undefined,
    },
  });

  session.fullName = user.fullName;
  await session.save();

  return NextResponse.json({ user: publicUser(user) });
}
