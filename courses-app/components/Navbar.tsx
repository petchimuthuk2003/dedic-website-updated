'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const MARKETING = process.env.NEXT_PUBLIC_MARKETING_URL || 'https://dedicinfotech.com';

export default function Navbar() {
  const { user, signOut, loading } = useAuth();
  const pathname = usePathname();
  if (pathname?.startsWith('/play')) return null;

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/dedic-logo.png" alt="Dedic Infotech" className="h-9 w-auto" />
          <span className="font-black text-app-slate tracking-tight hidden sm:block">Courses</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm font-bold">
          <Link href="/" className="text-slate-500 hover:text-tech-blue">
            Catalog
          </Link>
          <a href={MARKETING} className="text-slate-500 hover:text-tech-blue hidden sm:inline">
            Dedic Infotech
          </a>
          {!loading && user ? (
            <>
              <Link href="/dashboard" className="text-slate-500 hover:text-tech-blue">
                Dashboard
              </Link>
              <button
                type="button"
                onClick={() => signOut()}
                className="px-4 py-2 rounded-xl bg-slate-100 text-app-slate hover:bg-slate-200"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-slate-500 hover:text-tech-blue">
                Login
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 rounded-xl bg-tech-blue text-white hover:bg-blue-700"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
