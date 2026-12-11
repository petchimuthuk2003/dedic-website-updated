import type { Metadata } from 'next';
import PythonCoursePage from '@/components/PythonCoursePage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Python Course',
  description: 'Python programming course from Dedic Infotech.',
  path: '/courses/python',
});

export default function Page() {
  return <PythonCoursePage />;
}
