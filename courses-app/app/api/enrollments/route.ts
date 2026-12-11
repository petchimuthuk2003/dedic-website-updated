import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireUser } from '@/lib/session';

export async function GET() {
  const session = await requireUser();
  if (!session?.userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: session.userId },
    include: { course: true },
    orderBy: { enrolledAt: 'desc' },
  });

  return NextResponse.json({
    enrollments: enrollments.map((e) => ({
      id: e.id,
      courseId: e.course.slug,
      courseDbId: e.courseId,
      courseName: e.course.title,
      paymentId: e.paymentId,
      amountPaise: e.amountPaise,
      enrolledAt: e.enrolledAt,
      completedLessons: e.completedLessons,
      completedAt: e.completedAt,
      certificateId: e.certificateId,
      thumbnail: e.course.thumbnail,
    })),
  });
}

export async function PATCH(req: Request) {
  const session = await requireUser();
  if (!session?.userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const enrollmentId = body.enrollmentId as string | undefined;
  const completedLessons = body.completedLessons as string[] | undefined;
  const totalLessons = Number(body.totalLessons || 0);

  if (!enrollmentId || !Array.isArray(completedLessons)) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
  }

  const existing = await prisma.enrollment.findFirst({
    where: { id: enrollmentId, userId: session.userId },
  });
  if (!existing) {
    return NextResponse.json({ error: 'Enrollment not found' }, { status: 404 });
  }

  const isComplete = totalLessons > 0 && completedLessons.length >= totalLessons;
  const certificateId = isComplete
    ? existing.certificateId || `DEDIC-${existing.id.slice(0, 8).toUpperCase()}`
    : existing.certificateId;

  const updated = await prisma.enrollment.update({
    where: { id: enrollmentId },
    data: {
      completedLessons,
      ...(isComplete
        ? {
            completedAt: existing.completedAt || new Date(),
            certificateId,
          }
        : {}),
    },
    include: { course: true },
  });

  return NextResponse.json({
    enrollment: {
      id: updated.id,
      courseId: updated.course.slug,
      completedLessons: updated.completedLessons,
      completedAt: updated.completedAt,
      certificateId: updated.certificateId,
    },
  });
}
