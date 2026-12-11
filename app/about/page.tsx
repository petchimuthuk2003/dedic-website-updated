import type { Metadata } from 'next';
import AboutUs from '@/components/AboutUs';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Dedic Infotech',
  description: 'Learn about Dedic Infotech — AI-powered digital products and enterprise solutions from Tirunelveli, India.',
  path: '/about',
});

export default function Page() {
  return <AboutUs />;
}
