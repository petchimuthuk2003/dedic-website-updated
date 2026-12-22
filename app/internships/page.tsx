import type { Metadata } from 'next';
import InternshipsPage from '@/components/InternshipsPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Internships in Tirunelveli — Web, App & UI/UX | Dedic Infotech',
  description:
    'Hands-on internships at Dedic Infotech, Tirunelveli: build real-world skills in web development, mobile apps and UI/UX design.',
  path: '/internships',
});

export default function Page() {
  return <InternshipsPage />;
}
