import type { Metadata } from 'next';
import CoursesPage from '@/components/CoursesPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Courses & Training',
  description: 'Hands-on tech courses from Dedic Infotech — UI/UX, web, mobile, fullstack, and Python.',
  path: '/courses',
});

export default function Page() {
  return <CoursesPage />;
}
