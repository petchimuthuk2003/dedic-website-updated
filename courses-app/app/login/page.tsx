'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import GoogleSignInButton from '@/components/GoogleSignInButton';

const DEMO_EMAIL = process.env.NEXT_PUBLIC_DEMO_EMAIL || 'demo@dedic.in';
const DEMO_PASSWORD = 'Demo@1234';

const ERROR_MESSAGES: Record<string, string> = {
  google_not_configured: 'Google sign-in is not configured yet.',
  invalid_oauth_state: 'Google sign-in expired. Please try again.',
  google_failed: 'Google sign-in failed. Please try again.',
  email_not_verified: 'Verify your Google email, then try again.',
  access_denied: 'Google sign-in was cancelled.',
};

function LoginForm() {
  const { user, loading, signInWithEmail } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const q = searchParams.get('error');
    if (q) setError(ERROR_MESSAGES[q] || 'Sign-in failed. Please try again.');
  }, [searchParams]);

  useEffect(() => {
    if (!loading && user) router.replace('/dashboard');
  }, [user, loading, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const { error: err } = await signInWithEmail(email, password);
    setBusy(false);
    if (err) setError(err);
    else router.replace('/dashboard');
  };

  const handleDemo = async () => {
    setBusy(true);
    setError('');
    const { error: err } = await signInWithEmail(DEMO_EMAIL, DEMO_PASSWORD, { demo: true });
    setBusy(false);
    if (err) setError(err);
    else router.replace('/play/ui-ux-design');
  };

  if (loading) return null;

  return (
    <main className="min-h-screen flex flex-col justify-center py-12 px-6 pt-32">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-tech-blue mb-6 text-sm font-bold uppercase tracking-wider"
        >
          <ArrowLeft size={16} /> Back to catalog
        </Link>
        <h1 className="text-4xl font-black text-app-slate tracking-tight mb-2">Welcome</h1>
        <p className="text-slate-500 mb-8">Sign in to access your courses.</p>

        <div className="glass-panel py-8 px-6 rounded-[2rem] bg-white/60">
          <GoogleSignInButton next="/dashboard" />

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">or</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              required
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-tech-blue"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-tech-blue"
            />
            {error ? <p className="text-sm text-red-500 font-medium">{error}</p> : null}
            <button
              type="submit"
              disabled={busy}
              className="w-full py-3 rounded-2xl bg-tech-blue text-white font-black uppercase tracking-widest hover:bg-blue-700 disabled:opacity-60"
            >
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <button
            type="button"
            onClick={handleDemo}
            disabled={busy}
            className="mt-4 w-full py-3 rounded-2xl border border-slate-200 font-bold text-app-slate hover:bg-slate-50 disabled:opacity-60"
          >
            Try demo access
          </button>

          <p className="mt-6 text-center text-sm text-slate-500">
            New here?{' '}
            <Link href="/signup" className="font-bold text-tech-blue">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <LoginForm />
    </Suspense>
  );
}
