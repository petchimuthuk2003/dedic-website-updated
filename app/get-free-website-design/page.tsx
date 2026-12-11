import type { Metadata } from 'next';
import FreeWebsiteDesignPage from '@/components/FreeWebsiteDesignPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Get a Free Website Design',
  description: 'Request a free website design consultation from Dedic Infotech.',
  path: '/get-free-website-design',
});

export default function Page() {
  return <FreeWebsiteDesignPage />;
}
