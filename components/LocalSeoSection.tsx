import Link from 'next/link';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { LOCAL, LOCAL_FAQS } from '@/data/local';
import JsonLd from '@/components/JsonLd';
import { faqJsonLd } from '@/lib/seo';

export default function LocalSeoSection() {
  return (
    <section className="py-16 md:py-24 border-y border-slate-200 bg-gradient-to-b from-white to-slate-50/80">
      <JsonLd data={faqJsonLd()} />
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <span className="text-tech-blue font-black text-[11px] uppercase tracking-[0.5em] block mb-4">
              Tirunelveli · Tamil Nadu
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-app-slate tracking-tighter leading-tight mb-5">
              A software company rooted in Tirunelveli
            </h2>
            <p className="text-slate-500 text-base md:text-lg leading-relaxed font-medium mb-8">
              Dedic Infotech builds digital products from Vadavoorpatti, Tirunelveli — serving local
              businesses across Nellai, Tuticorin, Nagercoil, and Madurai, plus remote clients across India.
            </p>

            <ul className="space-y-4 text-slate-600 font-medium mb-8">
              <li className="flex items-start gap-3">
                <MapPin className="text-tech-blue shrink-0 mt-0.5" size={20} />
                <a
                  href={LOCAL.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-tech-blue transition-colors"
                >
                  {LOCAL.fullAddress}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-tech-blue shrink-0" size={20} />
                <a href={`tel:${LOCAL.phoneE164}`} className="hover:text-tech-blue transition-colors">
                  {LOCAL.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-tech-blue shrink-0" size={20} />
                <a href={`mailto:${LOCAL.email}`} className="hover:text-tech-blue transition-colors">
                  {LOCAL.email}
                </a>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 mb-8">
              {LOCAL.areaServed.slice(0, 6).map((area) => (
                <span
                  key={area}
                  className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-600"
                >
                  {area}
                </span>
              ))}
            </div>

            <Link
              href="/tirunelveli"
              className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-tech-blue hover:text-blue-700"
            >
              Tirunelveli software company guide <ArrowRight size={16} />
            </Link>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-app-slate mb-2">Local questions we hear often</h3>
            {LOCAL_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-lg open:shadow-tech-blue/5"
              >
                <summary className="cursor-pointer list-none font-bold text-app-slate pr-6 relative">
                  {faq.question}
                  <span className="absolute right-0 top-0 text-tech-blue group-open:rotate-45 transition-transform text-xl leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-slate-500 text-sm leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
