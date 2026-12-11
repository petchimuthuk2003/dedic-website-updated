import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import Providers from '@/components/Providers';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import { organizationJsonLd } from '@/lib/seo';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://dedicinfotech.com'),
  title: {
    default: 'Dedic Infotech | Enterprise Digital Solutions',
    template: '%s | Dedic Infotech',
  },
  description:
    'Dedic Infotech builds scalable digital products and services — DSitesAI, DDesk, DFlow, Mugavaree, and custom software that help businesses generate revenue.',
  keywords: [
    'Dedic Infotech',
    'software company Tirunelveli',
    'AI website builder',
    'custom software India',
    'DSitesAI',
    'DDesk',
    'DFlow',
    'Mugavaree',
  ],
  alternates: { canonical: 'https://dedicinfotech.com/' },
  openGraph: {
    title: 'Dedic Infotech | Enterprise Digital Solutions',
    description:
      'Scalable digital products and services that help businesses attract, engage, and convert customers.',
    url: 'https://dedicinfotech.com/',
    siteName: 'Dedic Infotech',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: '/dedic-logo.png', alt: 'Dedic Infotech' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dedic Infotech | Enterprise Digital Solutions',
    description:
      'Scalable digital products and services that help businesses attract, engage, and convert customers.',
    images: ['/dedic-logo.png'],
  },
  icons: { icon: '/favicon.webp' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`scroll-smooth ${plusJakarta.variable}`}>
      <head>
        <JsonLd data={organizationJsonLd()} />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-MWMCV5KTM1" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-MWMCV5KTM1');
            `,
          }}
        />
      </head>
      <body className="font-sans">
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
