import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { buildPageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildPageMetadata({
  title: 'Products — Mugavaree, DDesk, DFlow, DSitesAI & More',
  description:
    'Explore Dedic Infotech products: Mugavaree, Beetle TechWorks, Chettinad Creation, DDesk, DFlow, and DSitesAI.',
  path: '/products',
  keywords: [
    'Dedic Infotech products',
    'DSitesAI',
    'DDesk',
    'DFlow',
    'Mugavaree',
    'Beetle TechWorks',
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
            Owned products and platforms engineered by Dedic Infotech — not just client work.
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
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
