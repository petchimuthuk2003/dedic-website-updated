import type { Metadata } from 'next';
import AboutUs from '@/components/AboutUs';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Dedic Infotech | Tirunelveli Software Company',
  description:
    'Dedic Infotech is a Tirunelveli-based software company building AI products and custom digital systems for Tamil Nadu and India.',
  path: '/about',
  keywords: [
    'about Dedic Infotech',
    'software company Tirunelveli',
    'IT company Vadavoorpatti',
  ],
});

export default function Page() {
  return <AboutUs />;
}
