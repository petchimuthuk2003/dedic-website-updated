import type { Metadata } from 'next';
import Home from '@/components/Home';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Dedic Infotech | Software Company in Tirunelveli',
  description:
    'Dedic Infotech is a Tirunelveli software company building websites, apps, and products like DSitesAI, DDesk, DFlow, Mugavaree, and Book My Festive — systems that generate revenue.',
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
