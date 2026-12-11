import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { LOCAL, LOCAL_FAQS } from '@/data/local';
import { PRODUCTS } from '@/data/products';
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  DEFAULT_LOCAL_KEYWORDS,
  faqJsonLd,
} from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildPageMetadata({
  title: 'Software Company in Tirunelveli | Dedic Infotech',
  description:
    'Dedic Infotech is based in Tirunelveli (TVL) and builds websites, apps, custom software, and AI products for clients across India and the world.',
  path: '/tirunelveli',
  keywords: [
    ...DEFAULT_LOCAL_KEYWORDS,
    'best software company Tirunelveli',
    'Tirunelveli IT company worldwide',
    'remote software development India',
  ],
});

const services = [
  'Website design & development for startups and businesses',
  'Custom software for billing, inventory, and operations',
  'Mobile apps for iOS and Android',
  'SEO and lead-generation websites',
  'AI products: DSitesAI, DDesk, DFlow, Mugavaree, Book My Festive',
  'Cloud hosting, domain, and ongoing support — remote or on-site',
];

export default function TirunelveliPage() {
  return (
    <main className="pt-32 pb-20 px-6 min-h-screen">
      <JsonLd data={faqJsonLd(LOCAL_FAQS)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Tirunelveli', path: '/tirunelveli' },
        ])}
      />

      <div className="container mx-auto max-w-7xl">
        <nav className="text-sm text-slate-400 mb-10 font-medium">
          <Link href="/" className="hover:text-tech-blue">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-app-slate">Tirunelveli</span>
        </nav>

        <header className="max-w-4xl mb-16">
          <p className="text-tech-blue font-black text-[11px] uppercase tracking-[0.5em] mb-4">
            HQ in Tirunelveli · Clients worldwide
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-app-slate tracking-tighter leading-tight mb-6">
            Software company in Tirunelveli — Dedic Infotech
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed font-medium">
            We are located in Tirunelveli (TVL) at {LOCAL.streetAddress} — and we serve clients across
            India and the world. Web, apps, custom software, and owned products that ship.
          </p>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
          <div className="rounded-3xl overflow-hidden border border-slate-100 bg-white shadow-xl shadow-slate-200/40 min-h-[280px]">
            <iframe
              title="Dedic Infotech Tirunelveli office map"
              src={LOCAL.mapEmbedUrl}
              className="w-full h-full min-h-[280px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/40">
            <h2 className="text-2xl font-bold text-app-slate mb-6">Visit or call us</h2>
            <ul className="space-y-5 text-slate-600 font-medium">
              <li className="flex gap-3">
                <MapPin className="text-tech-blue shrink-0" size={22} />
                <span>{LOCAL.fullAddress}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-tech-blue shrink-0" size={22} />
                <a href={`tel:${LOCAL.phoneE164}`} className="hover:text-tech-blue">
                  {LOCAL.phoneDisplay}
                </a>
              </li>
            </ul>
            <p className="mt-6 text-sm text-slate-500 leading-relaxed">
              Hours: Mon–Sat, 9:00 AM – 6:00 PM IST. Tamil and English support.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="inline-flex justify-center items-center gap-2 px-6 py-3.5 bg-tech-blue text-white font-black rounded-xl text-sm uppercase tracking-widest"
              >
                Book a strategy call <ArrowRight size={16} />
              </Link>
              <a
                href={LOCAL.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center gap-2 px-6 py-3.5 border border-slate-200 font-black rounded-xl text-sm uppercase tracking-widest text-app-slate"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold text-app-slate tracking-tighter mb-8">
            What clients hire us for
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-white border border-slate-100 p-5"
              >
                <CheckCircle2 className="text-tech-blue shrink-0 mt-0.5" size={20} />
                <span className="text-slate-600 font-medium leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold text-app-slate tracking-tighter mb-4">
            Products built from Tirunelveli
          </h2>
          <p className="text-slate-500 mb-8 max-w-2xl">
            Owned platforms engineered at our TVL HQ — used by teams beyond Tamil Nadu.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCTS.slice(0, 6).map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5 hover:border-tech-blue/30 transition-all"
              >
                <p className="text-[11px] font-black uppercase tracking-[0.3em] text-tech-blue mb-2">
                  {product.category}
                </p>
                <h3 className="text-lg font-bold text-app-slate">{product.name}</h3>
                <p className="text-sm text-slate-500 mt-2">{product.tagline}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-extrabold text-app-slate tracking-tighter mb-6">
            FAQ — Dedic Infotech Tirunelveli
          </h2>
          <div className="space-y-4 max-w-3xl">
            {LOCAL_FAQS.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-slate-100 bg-white p-6">
                <h3 className="font-bold text-app-slate mb-2">{faq.question}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
