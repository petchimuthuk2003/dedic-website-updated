'use client';

import { Suspense } from 'react';
import DashboardPage from '@/components/DashboardPage';

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <DashboardPage />
    </Suspense>
  );
}
