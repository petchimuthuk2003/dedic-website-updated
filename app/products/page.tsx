import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, ExternalLink, Smartphone } from 'lucide-react';
import { CLIENT_DELIVERABLES, PRODUCTS } from '@/data/products';
import { buildPageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import PromoVideo from '@/components/PromoVideo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Products — BookMyFestive, DFlow, DDesk, DSitesAI & Mugavaree',
  description:
    'Dedic Infotech owned products: BookMyFestive, DFlow, DDesk, DSitesAI, and Mugavaree — plus selected client websites we delivered.',
  path: '/products',
  keywords: [
    'Dedic Infotech products',
    'BookMyFestive',
    'DFlow',
    'DDesk',
    'DSitesAI',
    'Mugavaree',
  ],
});

export default function ProductsPage() {
  return (
    <main className="pt-32 pb-20 px-6 min-h-screen">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
        ])}
      />
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-tech-blue/10 rounded-full blur-[80px] -z-10" />
          <p className="text-tech-blue font-black text-[11px] uppercase tracking-[0.5em] mb-4">
            Dedic Products
          </p>
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-app-slate to-tech-blue tracking-tighter mb-6">
            What we build
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
            Our products — BookMyFestive, DFlow, DDesk, DSitesAI, and Mugavaree — engineered and owned by Dedic
            Infotech.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PRODUCTS.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group relative bg-white rounded-3xl p-4 transition-all duration-500 hover:shadow-2xl hover:shadow-tech-blue/10 border border-slate-100 hover:border-tech-blue/30 overflow-hidden flex flex-col"
            >
              <div className="relative h-52 w-full rounded-2xl overflow-hidden mb-6 bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
              <div className="px-2 pb-2">
                <p className="text-[11px] font-black uppercase tracking-[0.3em] text-tech-blue mb-2">
                  {product.category}
                </p>
                <div className="flex justify-between items-start mb-3 gap-4">
                  <h2 className="text-2xl font-bold text-app-slate leading-tight group-hover:text-tech-blue transition-colors">
                    {product.name}
                  </h2>
                  <span className="p-2 rounded-full bg-slate-50 text-slate-400 group-hover:bg-tech-blue group-hover:text-white transition-all duration-300 shrink-0">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">{product.description}</p>
                {product.playStoreUrl && (
                  <p className="mt-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500">
                    <Smartphone size={14} /> Web + Android app
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>

        <PromoVideo heading="See all five in under a minute" className="!pb-0 mt-8" />

        <section className="mt-24">
          <div className="text-center mb-12">
            <p className="text-tech-blue font-black text-[11px] uppercase tracking-[0.5em] mb-4">
              Client work
            </p>
            <h2 className="text-3xl md:text-5xl font-extrabold text-app-slate tracking-tighter mb-4">
              Websites and apps we delivered
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
              Selected platforms, sites, and mobile apps we built for clients — not Dedic-owned products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CLIENT_DELIVERABLES.map((item) => (
              <div
                key={item.name}
                className="group relative bg-white rounded-3xl p-4 transition-all duration-500 hover:shadow-2xl hover:shadow-tech-blue/10 border border-slate-100 hover:border-tech-blue/30 overflow-hidden flex flex-col"
              >
                <div className="relative h-52 w-full rounded-2xl overflow-hidden mb-6 bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    loading="lazy"
                    decoding="async"
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                  />
                </div>
                <div className="px-2 pb-2">
                  <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 mb-2">
                    Client delivery{item.client ? ` · ${item.client}` : ''}
                  </p>
                  <div className="flex justify-between items-start mb-3 gap-4">
                    <h3 className="text-2xl font-bold text-app-slate leading-tight group-hover:text-tech-blue transition-colors">
                      {/* Stretched link: the whole card opens the site; the Play button sits above it. */}
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                        {item.name}
                      </a>
                    </h3>
                    <span className="p-2 rounded-full bg-slate-50 text-slate-400 group-hover:bg-tech-blue group-hover:text-white transition-all duration-300 shrink-0">
                      <ExternalLink size={18} />
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
                  {item.playStoreUrl && (
                    <a
                      href={item.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-app-slate hover:bg-black text-white text-xs font-black uppercase tracking-widest transition-colors"
                    >
                      <Smartphone size={14} /> Android app on Google Play
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
