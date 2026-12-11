import type { Metadata } from 'next';
import TechnologiesPage from '@/components/TechnologiesPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Technologies We Use',
  description: 'React, Next.js, Flutter, AWS, and more — the technology stack behind Dedic Infotech products and services.',
  path: '/technologies',
});

export default function Page() {
  return <TechnologiesPage />;
}
