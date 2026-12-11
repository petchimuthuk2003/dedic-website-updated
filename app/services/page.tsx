import type { Metadata } from 'next';
import ServicesPage from '@/components/ServicesPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Digital Services — Web, Mobile, Cloud & Marketing',
  description: 'Web development, mobile apps, custom software, digital marketing, UI/UX, and cloud solutions from Dedic Infotech.',
  path: '/services',
});

export default function Page() {
  return <ServicesPage />;
}
