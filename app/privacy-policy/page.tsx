import type { Metadata } from 'next';
import PrivacyPolicyPage from '@/components/PrivacyPolicyPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: 'Privacy policy for Dedic Infotech.',
  path: '/privacy-policy',
});

export default function Page() {
  return <PrivacyPolicyPage />;
}
