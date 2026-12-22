import type { Metadata } from 'next';
import FreeWebsiteDesignPage from '@/components/FreeWebsiteDesignPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Get a Free Website Design',
  description:
    'Get a free website design mockup from Dedic Infotech, Tirunelveli. Share your business details and we design a custom homepage concept at no cost.',
  path: '/get-free-website-design',
});

export default function Page() {
  return <FreeWebsiteDesignPage />;
}
