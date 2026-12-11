import type { Metadata } from 'next';
import ContactPage from '@/components/ContactPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Dedic Infotech | Tirunelveli Office',
  description:
    'Contact Dedic Infotech in Tirunelveli — 147A West Street, Vadavoorpatti 627152. Call +91 8148376909 or email business@dedicinfotech.com.',
  path: '/contact',
  keywords: [
    'contact Dedic Infotech',
    'software company Tirunelveli phone',
    'Vadavoorpatti IT company',
  ],
});

export default function Page() {
  return <ContactPage />;
}
