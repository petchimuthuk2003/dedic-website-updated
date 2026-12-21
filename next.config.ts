import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  // Self-contained build; CI ships only this to the VPS (no npm install on the server).
  output: 'standalone',
  outputFileTracingRoot: path.join(__dirname),
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'mugavaree.com' },
      { protocol: 'https', hostname: 'dsitesai.com' },
      { protocol: 'https', hostname: 'beetletechworks.com' },
      { protocol: 'https', hostname: 'www.chettinadcreations.com' },
      { protocol: 'https', hostname: 'dedicinfotech.tech' },
      { protocol: 'https', hostname: 'dflow.dsitesai.com' },
    ],
  },
  async redirects() {
    const courses = 'https://courses.dedicinfotech.com';
    return [
      {
        source: '/portfolio',
        destination: '/products',
        permanent: true,
      },
      { source: '/courses', destination: courses, permanent: true },
      { source: '/courses/:path*', destination: `${courses}/courses/:path*`, permanent: true },
      { source: '/login', destination: `${courses}/login`, permanent: true },
      { source: '/signup', destination: `${courses}/signup`, permanent: true },
      { source: '/dashboard', destination: `${courses}/dashboard`, permanent: true },
      { source: '/checkout/:path*', destination: `${courses}/checkout/:path*`, permanent: true },
      { source: '/play/:path*', destination: `${courses}/play/:path*`, permanent: true },
      { source: '/certificate/:path*', destination: `${courses}/certificate/:path*`, permanent: true },
    ];
  },
};

export default nextConfig;
