import type { Metadata } from 'next';
import TermsOfServicePage from '@/components/TermsOfServicePage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service',
  description: 'Terms of service for Dedic Infotech.',
  path: '/terms-of-service',
});

export default function Page() {
  return <TermsOfServicePage />;
}
