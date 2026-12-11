'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '';
  const isPlayer = pathname.includes('/play');

  if (isPlayer) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col selection:bg-tech-blue/20 selection:text-tech-blue">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-15%] right-[-10%] w-[800px] h-[800px] bg-tech-blue/5 rounded-full blur-[140px] animate-pulse-slow" />
      </div>
      <Navbar />
      <div className="flex-grow flex flex-col relative z-10">{children}</div>
      <Footer />
    </div>
  );
}
