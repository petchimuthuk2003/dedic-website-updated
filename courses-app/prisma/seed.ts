import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const course = await prisma.course.upsert({
    where: { slug: 'ui-ux-design' },
    update: {
      title: 'UI/UX Design Master Course with AI',
      description:
        'Beginner to pro UI/UX course covering Figma, research, prototyping, and AI-assisted design.',
      pricePaise: 39900,
      mrpPaise: 300000,
      thumbnail: '/uiux-course-thumbnail.webp',
      published: true,
    },
    create: {
      slug: 'ui-ux-design',
      title: 'UI/UX Design Master Course with AI',
      description:
        'Beginner to pro UI/UX course covering Figma, research, prototyping, and AI-assisted design.',
      pricePaise: 39900,
      mrpPaise: 300000,
      thumbnail: '/uiux-course-thumbnail.webp',
      published: true,
    },
  });

  const demoEmail = (process.env.DEMO_EMAIL || 'demo@dedic.in').toLowerCase();
  const demoPassword = process.env.DEMO_PASSWORD || 'Demo@1234';
  const passwordHash = await bcrypt.hash(demoPassword, 12);

  const demoUser = await prisma.user.upsert({
    where: { email: demoEmail },
    update: { passwordHash, fullName: 'Demo Student' },
    create: {
      email: demoEmail,
      passwordHash,
      fullName: 'Demo Student',
      phone: '9999999999',
    },
  });

  await prisma.enrollment.upsert({
    where: {
      userId_courseId: { userId: demoUser.id, courseId: course.id },
    },
    update: {},
    create: {
      userId: demoUser.id,
      courseId: course.id,
      paymentId: 'DEMO-ACCESS',
      amountPaise: 0,
      completedLessons: [],
    },
  });

  console.log('Seeded course', course.slug, 'and demo user', demoEmail);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
