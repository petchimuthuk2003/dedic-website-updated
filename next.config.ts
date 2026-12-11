import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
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
    return [
      {
        source: '/portfolio',
        destination: '/products',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
