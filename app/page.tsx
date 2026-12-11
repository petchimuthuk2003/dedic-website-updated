import type { Metadata } from 'next';
import Home from '@/components/Home';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Dedic Infotech | Software Company in Tirunelveli',
  description:
    'Dedic Infotech is based in Tirunelveli and builds websites, apps, and products like DSitesAI, DDesk, DFlow, Mugavaree, and Book My Festive for clients across India and worldwide.',
  path: '/',
  keywords: [
    'Dedic Infotech',
    'software company Tirunelveli',
    'web development Tirunelveli',
    'custom software Tamil Nadu',
    'AI products India',
    'Book My Festive',
  ],
});

export default function HomePage() {
  return <Home />;
}
