import type { Metadata } from 'next';
import UiUxDesignCoursePage from '@/components/UiUxDesignCoursePage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'UI/UX Design Course',
  description: 'Learn UI/UX design with Dedic Infotech — portfolio projects and mentorship.',
  path: '/courses/ui-ux-design',
});

export default function Page() {
  return <UiUxDesignCoursePage />;
}
