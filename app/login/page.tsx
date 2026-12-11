import type { Metadata } from 'next';
import LoginPage from '@/components/LoginPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Log in',
  description: 'Log in to Dedic Infotech.',
  path: '/login',
});

export default function Page() {
  return <LoginPage />;
}
