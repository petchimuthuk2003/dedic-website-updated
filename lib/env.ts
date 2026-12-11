export function publicEnv(name: string, viteFallback?: string): string {
  const nextKey = `NEXT_PUBLIC_${name}`;
  const viteKey = viteFallback || `VITE_${name}`;
  return process.env[nextKey] || process.env[viteKey] || '';
}
