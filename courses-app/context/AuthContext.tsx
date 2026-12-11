'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type AuthUser = {
  id: string;
  email: string;
  fullName: string | null;
  phone: string | null;
};

type AuthContextType = {
  user: AuthUser | null;
  loading: boolean;
  refresh: () => Promise<void>;
  signInWithEmail: (
    email: string,
    password: string,
    opts?: { demo?: boolean }
  ) => Promise<{ error: string | null; user: AuthUser | null }>;
  signUp: (
    email: string,
    password: string,
    fullName?: string
  ) => Promise<{ error: string | null; user: AuthUser | null }>;
  signOut: () => Promise<void>;
  updateProfile: (data: { fullName?: string; phone?: string }) => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { credentials: 'include' });
      const data = await res.json();
      setUser(data.user ?? null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const signInWithEmail = async (
    email: string,
    password: string,
    opts?: { demo?: boolean }
  ) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password, demo: opts?.demo }),
    });
    const data = await res.json();
    if (!res.ok) return { error: data.error || 'Login failed', user: null };
    setUser(data.user);
    return { error: null, user: data.user as AuthUser };
  };

  const signUp = async (email: string, password: string, fullName?: string) => {
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password, fullName }),
    });
    const data = await res.json();
    if (!res.ok) return { error: data.error || 'Signup failed', user: null };
    setUser(data.user);
    return { error: null, user: data.user as AuthUser };
  };

  const signOut = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    setUser(null);
  };

  const updateProfile = async (data: { fullName?: string; phone?: string }) => {
    const res = await fetch('/api/auth/me', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (res.ok) setUser(json.user);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, refresh, signInWithEmail, signUp, signOut, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
