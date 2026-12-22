import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  poweredByHeader: false,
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
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  async redirects() {
    const courses = 'https://courses.dedicinfotech.com';
    return [
      // www.dedicinfotech.com served a duplicate copy of the site; send it to the apex.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.dedicinfotech.com' }],
        destination: 'https://dedicinfotech.com/:path*',
        permanent: true,
      },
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
