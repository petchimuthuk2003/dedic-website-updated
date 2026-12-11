import type { Metadata } from 'next';
import CoursePlayerPage from '@/components/CoursePlayerPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Course Player — UI/UX Design',
  description: 'Play Dedic Infotech UI/UX course lessons.',
  path: '/play/ui-ux-design',
});

export default function Page() {
  return <CoursePlayerPage />;
}
