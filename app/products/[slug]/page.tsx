import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, CheckCircle2, Smartphone } from 'lucide-react';
import { getAllProductSlugs, getProduct } from '@/data/products';
import { breadcrumbJsonLd, buildPageMetadata, productJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return buildPageMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/products/${product.slug}`,
    image: `/og/${product.slug}`,
    keywords: product.keywords,
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <main className="pt-32 pb-20 px-6 min-h-screen">
      <JsonLd data={productJsonLd(product)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />

      <div className="container mx-auto max-w-7xl">
        <nav className="text-sm text-slate-400 mb-10 font-medium">
          <Link href="/" className="hover:text-tech-blue">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-tech-blue">
            Products
          </Link>
          <span className="mx-2">/</span>
          <span className="text-app-slate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <div>
            <p className="text-tech-blue font-black text-[11px] uppercase tracking-[0.5em] mb-4">
              {product.category}
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold text-app-slate tracking-tighter leading-tight mb-6">
              {product.name}
            </h1>
            <p className="text-xl text-tech-blue font-semibold mb-4">{product.tagline}</p>
            <p className="text-slate-500 text-lg leading-relaxed mb-8">{product.longDescription}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={product.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-tech-blue hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-tech-blue/20 text-sm uppercase tracking-widest"
              >
                {product.ctaLabel} <ArrowUpRight size={18} />
              </a>
              {product.playStoreUrl && (
                <a
                  href={product.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-app-slate hover:bg-black text-white font-black rounded-2xl transition-all text-sm uppercase tracking-widest"
                >
                  <Smartphone size={18} /> Get it on Google Play
                </a>
              )}
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border border-slate-200 text-app-slate hover:bg-slate-50 font-black rounded-2xl transition-all text-sm uppercase tracking-widest"
              >
                Talk to Dedic <ArrowRight size={18} />
              </Link>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.image} alt={product.name} className="w-full h-auto object-cover" />
          </div>
        </div>

        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold text-app-slate tracking-tighter mb-8">
            What you get
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 rounded-2xl bg-white border border-slate-100 p-5"
              >
                <CheckCircle2 className="text-tech-blue shrink-0 mt-0.5" size={20} />
                <span className="text-slate-600 font-medium leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold text-app-slate tracking-tighter mb-6">
            Built with
          </h2>
          <div className="flex flex-wrap gap-3">
            {product.tech.map((item) => (
              <span
                key={item}
                className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-app-slate"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        {product.designs && product.designs.length > 0 && (
          <section className="mb-20">
            <div className="mb-10 max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-extrabold text-app-slate tracking-tighter mb-4">
                Designs we ship
              </h2>
              <p className="text-slate-500 leading-relaxed font-medium">
                Curated Dedic template designs from DSitesAI — schools, clinics, shops, creative studios, and more.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {product.designs.map((design) => (
                <article
                  key={design.slug}
                  className="rounded-3xl overflow-hidden border border-slate-100 bg-white hover:shadow-xl hover:shadow-tech-blue/10 transition-all"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={design.image} loading="lazy" decoding="async" alt={design.name} className="w-full h-44 object-cover" />
                  <div className="p-5">
                    <p className="text-[11px] font-black uppercase tracking-[0.3em] text-tech-blue mb-2">
                      {design.niche}
                    </p>
                    <h3 className="text-lg font-bold text-app-slate">{design.name}</h3>
                    <p className="text-slate-500 text-sm mt-2 leading-relaxed">{design.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="rounded-3xl glass-panel py-12 px-8 md:px-16 text-center border-slate-200">
          <h2 className="text-3xl md:text-4xl font-extrabold text-app-slate tracking-tighter mb-4">
            Ready to grow with {product.name}?
          </h2>
          <p className="text-slate-500 mb-8 max-w-2xl mx-auto">
            Launch the product or talk to Dedic about a custom build for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={product.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-tech-blue hover:bg-blue-700 text-white font-black rounded-2xl text-sm uppercase tracking-widest"
            >
              {product.ctaLabel}
            </a>
            {product.playStoreUrl && (
              <a
                href={product.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-app-slate hover:bg-black text-white font-black rounded-2xl transition-all text-sm uppercase tracking-widest"
              >
                <Smartphone size={18} /> Get it on Google Play
              </a>
            )}
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border border-slate-200 font-black rounded-2xl text-sm uppercase tracking-widest text-app-slate"
            >
              All products
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
