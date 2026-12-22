import type { Metadata } from 'next';
import PrivacyPolicyPage from '@/components/PrivacyPolicyPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: 'How Dedic Infotech collects, uses and protects your personal information across our website, products and services.',
  path: '/privacy-policy',
});

export default function Page() {
  return <PrivacyPolicyPage />;
}
