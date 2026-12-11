import type { Metadata } from 'next';
import { SITE_URL, type Product } from '@/data/products';

export const DEFAULT_OG = `${SITE_URL}/dedic-logo.png`;

export function absoluteUrl(path = '/'): string {
  if (path.startsWith('http')) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function buildPageMetadata({
  title,
  description,
  path = '/',
  image,
  keywords,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image || DEFAULT_OG);

  const resolvedTitle =
    title.includes('Dedic Infotech') || title.includes('|')
      ? { absolute: title }
      : title;

  return {
    title: resolvedTitle,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Dedic Infotech',
      type: 'website',
      locale: 'en_IN',
      images: [{ url: ogImage, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Dedic Infotech',
    legalName: 'DEDIC INFOTECH (OPC) PVT LTD',
    url: SITE_URL,
    logo: absoluteUrl('/dedic-logo.png'),
    email: 'business@dedicinfotech.com',
    telephone: '+91-8148376909',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '147A, West Street, Vadavoorpatti',
      addressLocality: 'Tirunelveli',
      addressRegion: 'TN',
      postalCode: '627152',
      addressCountry: 'IN',
    },
    sameAs: [
      'https://www.linkedin.com/company/dedic-infotech/',
      'https://www.facebook.com/profile.php?id=61577554199109',
      'https://www.instagram.com/dedicinfotech/',
    ],
  };
}

export function productJsonLd(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    applicationCategory: product.category,
    description: product.seoDescription,
    url: absoluteUrl(`/products/${product.slug}`),
    image: absoluteUrl(product.ogImage),
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      url: product.ctaUrl,
      availability: 'https://schema.org/InStock',
    },
    provider: {
      '@type': 'Organization',
      name: 'Dedic Infotech',
      url: SITE_URL,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
