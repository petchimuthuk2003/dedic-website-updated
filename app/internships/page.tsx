import type { Metadata } from 'next';
import InternshipsPage from '@/components/InternshipsPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Internships',
  description: 'Internship programs with Dedic Infotech.',
  path: '/internships',
});

export default function Page() {
  return <InternshipsPage />;
}
