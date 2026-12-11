import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireUser } from '@/lib/session';
import { verifyRazorpaySignature } from '@/lib/razorpay';

const bodySchema = z.object({
  razorpay_order_id: z.string(),
  razorpay_payment_id: z.string(),
  razorpay_signature: z.string(),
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

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = parsed.data;
    if (!verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature)) {
      return NextResponse.json({ error: 'Invalid payment signature' }, { status: 400 });
    }

    const payment = await prisma.payment.findUnique({
      where: { razorpayOrderId: razorpay_order_id },
      include: { course: true },
    });

    if (!payment || payment.userId !== session.userId) {
      return NextResponse.json({ error: 'Payment not found' }, { status: 404 });
    }

    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        status: 'paid',
      },
    });

    const enrollment = await prisma.enrollment.upsert({
      where: {
        userId_courseId: { userId: session.userId, courseId: payment.courseId },
      },
      update: {
        paymentId: razorpay_payment_id,
        amountPaise: payment.amountPaise,
      },
      create: {
        userId: session.userId,
        courseId: payment.courseId,
        paymentId: razorpay_payment_id,
        amountPaise: payment.amountPaise,
        completedLessons: [],
      },
      include: { course: true },
    });

    return NextResponse.json({
      ok: true,
      courseSlug: enrollment.course.slug,
      enrollmentId: enrollment.id,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 });
  }
}
