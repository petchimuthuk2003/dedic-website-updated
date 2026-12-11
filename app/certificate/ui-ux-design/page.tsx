import type { Metadata } from 'next';
import CertificatePage from '@/components/CertificatePage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Certificate — UI/UX Design',
  description: 'Your Dedic Infotech UI/UX design certificate.',
  path: '/certificate/ui-ux-design',
});

export default function Page() {
  return <CertificatePage />;
}
