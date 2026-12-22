import type { Metadata } from 'next';
import TermsOfServicePage from '@/components/TermsOfServicePage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service',
  description: 'Terms that govern use of the Dedic Infotech website, products and services, including payments, intellectual property and liability.',
  path: '/terms-of-service',
});

export default function Page() {
  return <TermsOfServicePage />;
}
