import Link from 'next/link';
import { ArrowRight, ChevronDown, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center pt-24 md:pt-28 pb-16 md:pb-20 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top,_rgba(1,112,196,0.12),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(15,23,42,0.06),_transparent_45%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-tech-blue/5 rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse-slow" />

      <div className="container mx-auto max-w-7xl relative z-10 flex flex-col items-center text-center mt-8 md:mt-16">
        <p className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-app-slate mb-4 md:mb-6">
          Dedic Infotech
        </p>

        <p className="inline-flex items-center gap-2 text-[11px] md:text-xs font-black uppercase tracking-[0.35em] text-tech-blue mb-8 md:mb-12">
          <MapPin size={14} /> Based in Tirunelveli · Serving worldwide
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[4.25rem] font-extrabold leading-[1.05] mb-6 md:mb-10 text-app-slate tracking-tighter max-w-5xl">
          We help businesses{' '}
          <span className="text-gradient">generate revenue</span>
        </h1>

        <p className="text-base md:text-lg text-slate-500 max-w-2xl mb-8 md:mb-10 leading-relaxed font-medium">
          Websites, apps, and owned products engineered in Tirunelveli (TVL) — delivered to clients across India and the world.
        </p>

        <div className="flex flex-row gap-3 sm:gap-6 items-center justify-center mb-12 md:mb-20 w-full sm:w-auto px-2 sm:px-0">
          <Link
            href="/contact"
            className="flex-1 sm:flex-none px-4 sm:px-8 py-3.5 sm:py-4 bg-tech-blue hover:bg-blue-700 text-white font-black rounded-xl sm:rounded-2xl transition-all flex items-center justify-center gap-2 sm:gap-4 shadow-xl shadow-tech-blue/20 group text-[11px] sm:text-sm uppercase tracking-wider sm:tracking-widest whitespace-nowrap"
          >
            Book a Free Strategy Call{' '}
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform sm:w-[18px] sm:h-[18px]"
            />
          </Link>
          <Link
            href="/products"
            className="flex-1 sm:flex-none px-4 sm:px-8 py-3.5 sm:py-4 bg-white border border-slate-200 text-app-slate hover:bg-slate-50 font-black rounded-xl sm:rounded-2xl transition-all flex items-center justify-center gap-2 sm:gap-4 text-[11px] sm:text-sm uppercase tracking-wider sm:tracking-widest whitespace-nowrap"
          >
            View Products
          </Link>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40 hidden md:block">
        <ChevronDown size={36} strokeWidth={1.5} className="text-slate-400" />
      </div>
    </section>
  );
};

export default Hero;
