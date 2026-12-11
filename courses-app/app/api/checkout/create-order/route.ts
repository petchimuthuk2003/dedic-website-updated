import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireUser } from '@/lib/session';
import { getRazorpay } from '@/lib/razorpay';

const bodySchema = z.object({
  courseSlug: z.string().min(1),
  fullName: z.string().min(1),
  phone: z.string().min(8),
});

export async function POST(req: Request) {
  try {
    const session = await requireUser();
    if (!session?.userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const parsed = bodySchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    const course = await prisma.course.findUnique({ where: { slug: parsed.data.courseSlug } });
    if (!course || !course.published) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    const existing = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: session.userId, courseId: course.id } },
    });
    if (existing) {
      return NextResponse.json({ error: 'Already enrolled', alreadyEnrolled: true }, { status: 409 });
    }

    await prisma.user.update({
      where: { id: session.userId },
      data: {
        fullName: parsed.data.fullName,
        phone: parsed.data.phone,
      },
    });

    const razorpay = getRazorpay();
    const order = await razorpay.orders.create({
      amount: course.pricePaise,
      currency: 'INR',
      receipt: `course_${course.slug}_${Date.now()}`.slice(0, 40),
      notes: {
        courseSlug: course.slug,
        userId: session.userId,
      },
    });

    await prisma.payment.create({
      data: {
        userId: session.userId,
        courseId: course.id,
        razorpayOrderId: order.id,
        amountPaise: course.pricePaise,
        status: 'created',
      },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: course.pricePaise,
      currency: 'INR',
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      course: {
        slug: course.slug,
        title: course.title,
      },
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Could not create order' }, { status: 500 });
  }
}
