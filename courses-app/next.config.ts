import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  // Self-contained build; CI ships only this to the VPS (no npm install on the server).
  output: 'standalone',
  outputFileTracingRoot: path.join(__dirname),
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
