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
    default: 'Dedic Infotech | Software Company in Tirunelveli',
    template: '%s | Dedic Infotech',
  },
  description:
    'Tirunelveli software company building DSitesAI, DDesk, DFlow, Mugavaree, Book My Festive, and custom web/mobile systems that help businesses generate revenue.',
  keywords: [
    'Dedic Infotech',
    'software company Tirunelveli',
    'web development Tirunelveli',
    'IT company Tamil Nadu',
    'AI website builder',
    'custom software India',
    'DSitesAI',
    'DDesk',
    'DFlow',
    'Mugavaree',
    'Book My Festive',
  ],
  alternates: { canonical: 'https://dedicinfotech.com/' },
  openGraph: {
    title: 'Dedic Infotech | Software Company in Tirunelveli',
    description:
      'Websites, apps, and owned products from Tirunelveli — built to attract customers and grow revenue.',
    url: 'https://dedicinfotech.com/',
    siteName: 'Dedic Infotech',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: '/dedic-logo.png', alt: 'Dedic Infotech Tirunelveli' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dedic Infotech | Software Company in Tirunelveli',
    description:
      'Websites, apps, and owned products from Tirunelveli — built to attract customers and grow revenue.',
    images: ['/dedic-logo.png'],
  },
  icons: { icon: '/favicon.webp' },
  other: {
    'geo.region': 'IN-TN',
    'geo.placename': 'Tirunelveli',
    'geo.position': '8.7139;77.7567',
    ICBM: '8.7139, 77.7567',
  },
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
