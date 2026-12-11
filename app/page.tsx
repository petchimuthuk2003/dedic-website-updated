import type { Metadata } from 'next';
import Home from '@/components/Home';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Dedic Infotech | Enterprise Digital Solutions',
  description:
    'We help businesses generate revenue with scalable digital products — DSitesAI, DDesk, DFlow, Mugavaree — plus custom web, mobile, and cloud solutions.',
  path: '/',
  keywords: [
    'Dedic Infotech',
    'enterprise digital solutions',
    'custom software Tirunelveli',
    'AI products India',
  ],
});

export default function HomePage() {
  return <Home />;
}
