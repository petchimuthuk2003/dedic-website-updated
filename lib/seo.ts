import type { Metadata } from 'next';
import { SITE_URL, type Product } from '@/data/products';
import { LOCAL, LOCAL_FAQS } from '@/data/local';

export const DEFAULT_OG = `${SITE_URL}/og/default`;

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
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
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
    '@type': ['Organization', 'ProfessionalService', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: LOCAL.brand,
    legalName: LOCAL.legalName,
    url: SITE_URL,
    logo: absoluteUrl('/dedic-logo.png'),
    image: absoluteUrl('/dedic-logo.png'),
    email: LOCAL.email,
    telephone: LOCAL.phoneE164,
    priceRange: LOCAL.priceRange,
    foundingDate: '2025',
    description: LOCAL.tagline,
    address: {
      '@type': 'PostalAddress',
      streetAddress: LOCAL.streetAddress,
      addressLocality: LOCAL.addressLocality,
      addressRegion: LOCAL.addressRegionCode,
      postalCode: LOCAL.postalCode,
      addressCountry: LOCAL.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: LOCAL.geo.latitude,
      longitude: LOCAL.geo.longitude,
    },
    areaServed: LOCAL.areaServed.map((name) => ({
      '@type': 'Place',
      name,
    })),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '18:00',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: LOCAL.phoneE164,
        contactType: 'sales',
        areaServed: ['IN', 'Worldwide'],
        availableLanguage: ['en', 'ta'],
      },
    ],
    sameAs: LOCAL.sameAs,
    knowsAbout: [
      'Web development',
      'Mobile app development',
      'Custom software',
      'AI website builder',
      'SEO',
      'Cloud solutions',
    ],
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[] = LOCAL_FAQS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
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
    image: absoluteUrl(`/og/${product.slug}`),
    operatingSystem: product.playStoreUrl ? 'Web, Android' : 'Web',
    ...(product.playStoreUrl ? { installUrl: product.playStoreUrl, sameAs: [product.ctaUrl, product.playStoreUrl] } : {}),
    offers: {
      '@type': 'Offer',
      url: product.ctaUrl,
      availability: 'https://schema.org/InStock',
    },
    provider: {
      '@type': 'Organization',
      name: 'Dedic Infotech',
      url: SITE_URL,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Tirunelveli',
        addressRegion: 'TN',
        addressCountry: 'IN',
      },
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

export const DEFAULT_LOCAL_KEYWORDS = [
  'Dedic Infotech',
  'software company Tirunelveli',
  'web development Tirunelveli',
  'mobile app development Tamil Nadu',
  'IT company Vadavoorpatti',
  'custom software Tirunelveli',
  'AI website builder India',
  'BookMyFestive',
  'DFlow',
  'DDesk',
  'DSitesAI',
  'Mugavaree',
];
