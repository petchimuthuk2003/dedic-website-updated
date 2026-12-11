import type { Metadata } from 'next';
import MobileAppDevelopmentCoursePage from '@/components/MobileAppDevelopmentCoursePage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Mobile App Development Course',
  description: 'Build iOS and Android apps with Dedic Infotech.',
  path: '/courses/mobile-app-development',
});

export default function Page() {
  return <MobileAppDevelopmentCoursePage />;
}
