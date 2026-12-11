import type { Metadata } from 'next';
import WebDevelopmentCoursePage from '@/components/WebDevelopmentCoursePage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Web Development Course',
  description: 'Beginner-friendly web development course from Dedic Infotech.',
  path: '/courses/web-development',
});

export default function Page() {
  return <WebDevelopmentCoursePage />;
}
