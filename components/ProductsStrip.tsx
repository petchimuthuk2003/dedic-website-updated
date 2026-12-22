import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '@/data/products';

export default function ProductsStrip() {
  return (
    <section className="py-16 md:py-24 border-y border-slate-200 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-tech-blue font-black text-[11px] uppercase tracking-[0.5em] block mb-4">
              Our Products
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-app-slate tracking-tighter">
              Platforms we own and ship
            </h2>
            <p className="text-slate-500 mt-4 font-medium leading-relaxed">
              BookMyFestive, DFlow, DDesk, DSitesAI, and Mugavaree — Dedic Infotech products, not client
              projects.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-tech-blue hover:text-blue-700"
          >
            View all products <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group rounded-3xl border border-slate-100 bg-slate-50/80 p-6 hover:border-tech-blue/30 hover:shadow-xl hover:shadow-tech-blue/10 transition-all"
            >
              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-tech-blue mb-3">
                {product.category}
              </p>
              <h3 className="text-xl font-bold text-app-slate group-hover:text-tech-blue transition-colors">
                {product.name}
              </h3>
              <p className="text-slate-500 text-sm mt-2 leading-relaxed">{product.tagline}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
