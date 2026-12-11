import type { MetadataRoute } from 'next';
import { PRODUCTS, SITE_URL } from '@/data/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/products',
    '/courses',
    '/courses/ui-ux-design',
    '/courses/web-development',
    '/courses/mobile-app-development',
    '/courses/fullstack-development',
    '/courses/python',
    '/technologies',
    '/contact',
    '/get-free-website-design',
    '/privacy-policy',
    '/terms-of-service',
  ];

  const now = new Date();

  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE_URL}${path || '/'}`,
      lastModified: now,
      changeFrequency: path === '' || path === '/products' ? ('weekly' as const) : ('monthly' as const),
      priority: path === '' ? 1 : path === '/products' ? 0.9 : 0.7,
    })),
    ...PRODUCTS.map((product) => ({
      url: `${SITE_URL}/products/${product.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
  ];
}
