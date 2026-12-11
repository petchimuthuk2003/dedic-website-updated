import type { Metadata } from 'next';
import FullStackDevelopmentCoursePage from '@/components/FullStackDevelopmentCoursePage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Full Stack Development Course',
  description: 'Full stack development training from Dedic Infotech.',
  path: '/courses/fullstack-development',
});

export default function Page() {
  return <FullStackDevelopmentCoursePage />;
}
