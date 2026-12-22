import JsonLd from './JsonLd';
import { SITE_URL } from '@/data/products';

export const PROMO = {
  wide: '/videos/dedic-promo-wide.mp4',
  widePoster: '/videos/dedic-promo-wide.webp',
  vertical: '/videos/dedic-promo-vertical.mp4',
  verticalPoster: '/videos/dedic-promo-vertical.webp',
  title: 'Dedic Infotech — five products, built in Tirunelveli',
  description:
    'A 57-second tour of BookMyFestive, DSitesAI, DFlow, DDesk and Mugavaree — the products Dedic Infotech builds in Tirunelveli.',
  duration: 'PT57S',
  uploadDate: '2026-12-22',
};

export function promoVideoJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: PROMO.title,
    description: PROMO.description,
    thumbnailUrl: [`${SITE_URL}${PROMO.widePoster}`],
    contentUrl: `${SITE_URL}${PROMO.wide}`,
    uploadDate: PROMO.uploadDate,
    duration: PROMO.duration,
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

/**
 * Click-to-play promo. Phones get the 9:16 cut, tablets and desktops the 16:9 cut.
 * preload="none" so neither file downloads until someone presses play.
 */
export default function PromoVideo({
  eyebrow = 'Watch · 57 seconds',
  heading = 'Five products. Built in Tirunelveli.',
  withJsonLd = false,
  className = '',
}: {
  eyebrow?: string;
  heading?: string;
  withJsonLd?: boolean;
  className?: string;
}) {
  return (
    <section className={`py-16 md:py-24 ${className}`}>
      {withJsonLd && <JsonLd data={promoVideoJsonLd()} />}
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="text-center mb-8 md:mb-12">
          <span className="text-tech-blue font-black text-[11px] uppercase tracking-[0.5em] block mb-4">
            {eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-app-slate tracking-tighter">{heading}</h2>
        </div>

        <video
          className="md:hidden block mx-auto w-full max-w-xs aspect-[9/16] rounded-3xl shadow-2xl shadow-tech-blue/20 bg-slate-900"
          controls
          playsInline
          preload="none"
          poster={PROMO.verticalPoster}
          aria-label={PROMO.title}
        >
          <source src={PROMO.vertical} type="video/mp4" />
        </video>

        <video
          className="hidden md:block w-full aspect-video rounded-3xl shadow-2xl shadow-tech-blue/20 bg-slate-900"
          controls
          playsInline
          preload="none"
          poster={PROMO.widePoster}
          aria-label={PROMO.title}
        >
          <source src={PROMO.wide} type="video/mp4" />
        </video>
      </div>
    </section>
  );
}
