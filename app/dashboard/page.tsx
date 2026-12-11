import type { Metadata } from 'next';
import { Suspense } from 'react';
import DashboardPage from '@/components/DashboardPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Dashboard',
  description: 'Your Dedic Infotech learning dashboard.',
  path: '/dashboard',
});

export default function Page() {
  return (
    <Suspense fallback={<div className="pt-32 text-center">Loading dashboard…</div>}>
      <DashboardPage />
    </Suspense>
  );
}
