import { NextResponse } from 'next/server';
import { z } from 'zod';
import { findUserByEmail, publicUser, verifyPassword } from '@/lib/auth';
import { getSession } from '@/lib/session';
import { prisma } from '@/lib/prisma';

const bodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
  demo: z.boolean().optional(),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase().trim();
    const user = await findUserByEmail(email);
    if (!user?.passwordHash || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
      return NextResponse.json(
        {
          error: user?.googleId
            ? 'This account uses Google sign-in. Continue with Google.'
            : 'Invalid email or password',
        },
        { status: 401 }
      );
    }

    if (parsed.data.demo) {
      const course = await prisma.course.findUnique({ where: { slug: 'ui-ux-design' } });
      if (course) {
        await prisma.enrollment.upsert({
          where: { userId_courseId: { userId: user.id, courseId: course.id } },
          update: {},
          create: {
            userId: user.id,
            courseId: course.id,
            paymentId: 'DEMO-ACCESS',
            amountPaise: 0,
            completedLessons: [],
          },
        });
      }
    }

    const session = await getSession();
    session.userId = user.id;
    session.email = user.email;
    session.fullName = user.fullName;
    session.isLoggedIn = true;
    await session.save();

    return NextResponse.json({ user: publicUser(user) });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Login failed' }, { status: 500 });
  }
}
