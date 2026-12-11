'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import GoogleSignInButton from '@/components/GoogleSignInButton';

export default function SignupPage() {
  const { user, loading, signUp } = useAuth();
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && user) router.replace('/dashboard');
  }, [user, loading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const { error: err } = await signUp(email, password, fullName);
    setBusy(false);
    if (err) setError(err);
    else router.replace('/dashboard');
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
        <h1 className="text-4xl font-black text-app-slate tracking-tight mb-2">Create account</h1>
        <p className="text-slate-500 mb-8">Start your learning journey with Dedic Courses.</p>

        <div className="glass-panel py-8 px-6 rounded-[2rem] bg-white/60">
          <GoogleSignInButton next="/dashboard" label="Sign up with Google" />

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">or</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              required
              placeholder="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-tech-blue"
            />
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
              minLength={8}
              placeholder="Password (min 8 chars)"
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
              {busy ? 'Creating…' : 'Sign up'}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link href="/login" className="font-bold text-tech-blue">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
