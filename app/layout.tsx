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
    'Based in Tirunelveli — Dedic Infotech builds BookMyFestive, DFlow, DDesk, DSitesAI, Mugavaree, and custom web/mobile systems for clients worldwide.',
  keywords: [
    'Dedic Infotech',
    'software company Tirunelveli',
    'web development Tirunelveli',
    'IT company Tamil Nadu',
    'AI website builder',
    'custom software India',
    'BookMyFestive',
    'DFlow',
    'DDesk',
    'DSitesAI',
    'Mugavaree',
  ],
  alternates: { canonical: 'https://dedicinfotech.com/' },
  openGraph: {
    title: 'Dedic Infotech | Software Company in Tirunelveli',
    description:
      'Based in Tirunelveli. Websites, apps, and owned products for clients across India and the world.',
    url: 'https://dedicinfotech.com/',
    siteName: 'Dedic Infotech',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: '/og/default', width: 1200, height: 630, alt: 'Dedic Infotech Tirunelveli' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dedic Infotech | Software Company in Tirunelveli',
    description:
      'Based in Tirunelveli. Websites, apps, and owned products for clients across India and the world.',
    images: ['/og/default'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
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
