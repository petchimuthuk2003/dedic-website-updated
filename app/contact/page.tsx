import type { Metadata } from 'next';
import ContactPage from '@/components/ContactPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Dedic Infotech',
  description: 'Book a free strategy call with Dedic Infotech. Email business@dedicinfotech.com or call +91 8148376909.',
  path: '/contact',
});

export default function Page() {
  return <ContactPage />;
}
