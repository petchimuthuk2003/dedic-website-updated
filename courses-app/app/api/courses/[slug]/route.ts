import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireUser } from '@/lib/session';

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const course = await prisma.course.findUnique({ where: { slug } });
  if (!course || !course.published) {
    return NextResponse.json({ error: 'Course not found' }, { status: 404 });
  }

  const session = await requireUser();
  let enrolled = false;
  if (session?.userId) {
    const enrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: session.userId, courseId: course.id } },
    });
    enrolled = Boolean(enrollment);
  }

  return NextResponse.json({ course, enrolled });
}
