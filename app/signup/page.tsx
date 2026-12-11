import type { Metadata } from 'next';
import LoginPage from '@/components/LoginPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Sign up',
  description: 'Sign up for Dedic Infotech.',
  path: '/signup',
});

export default function Page() {
  return <LoginPage />;
}
