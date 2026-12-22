import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Shield, Zap, Brain, Heart } from 'lucide-react';
import Hero from './Hero';
import Services from './Services';
import Testimonials from './Testimonials';
import Process from './Process';
import ProductsStrip from './ProductsStrip';
import PromoVideo from './PromoVideo';
import LocalSeoSection from './LocalSeoSection';
import { TECH_STACK } from '../constants';

const Home: React.FC = () => {
    return (
        <main className="flex-grow z-10">
            <Hero />

            {/* Tech Ecosystem Section */}
            <section id="tech" className="py-12 md:py-24 border-y border-slate-200 bg-white/40 backdrop-blur-sm overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="flex flex-col items-center gap-8 md:gap-16">
                        <span className="text-[11px] font-black text-tech-blue tracking-[0.4em] uppercase">Enterprise Technology Stack</span>
                        <div className="relative w-full overflow-hidden">
                            <div className="flex items-center gap-4 md:gap-8 animate-[scroll_5s_linear_infinite] md:animate-[scroll_8s_linear_infinite] whitespace-nowrap">
                                {[...TECH_STACK, ...TECH_STACK, ...TECH_STACK].map((tech, i) => (
                                    <div key={i} className="flex items-center gap-2 md:gap-4 group cursor-default transition-all duration-300 hover:scale-110 flex-shrink-0 bg-white border border-slate-200 rounded-lg md:rounded-xl px-4 py-1.5 md:px-6 md:py-2 shadow-sm">
                                        <img src={tech.icon} loading="lazy" decoding="async" alt={tech.name} className="w-6 h-6 md:w-10 md:h-10 object-contain" />
                                        <span className="text-[10px] md:text-xs font-bold text-slate-900 tracking-[0.1em] uppercase">
                                            {tech.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Services />

            <ProductsStrip />

            <PromoVideo withJsonLd className="bg-app-bg" />

            <LocalSeoSection />

            {/* Results / Social Proof Bar */}
            <section className="py-12 md:py-16 border-y border-slate-200 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { value: '50+', label: 'Projects Delivered' },
                            { value: '3x', label: 'Avg. Lead Growth for Clients' },
                            { value: '100%', label: 'On-Time Delivery Rate' },
                            { value: 'India & Global', label: 'Clients Served' },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <p className="text-4xl md:text-5xl font-black text-tech-blue tracking-tighter">{stat.value}</p>
                                <p className="text-slate-500 text-sm font-medium mt-2">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Partner With Us - Unique Centerpiece Layout */}
            <section className="relative py-16 md:py-32 overflow-hidden bg-slate-50/50">
                {/* Background Decor */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-tech-blue/5 rounded-full blur-[120px] -z-10"></div>

                <div className="container mx-auto px-4 md:px-6 max-w-7xl">

                    {/* Section Header */}
                    <div className="text-center mb-12 md:mb-24 max-w-3xl mx-auto">
                        <span className="text-tech-blue font-black text-[11px] uppercase tracking-[0.5em] block mb-4 md:mb-6">Your Growth Partner</span>
                        <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-black tracking-tighter leading-[1.1] md:leading-[1.05] mb-6 md:mb-8">
                            Why Dedic?
                        </h2>
                        <p className="text-slate-500 text-lg leading-relaxed font-medium">
                            We don't just write code — we build digital systems that generate leads, reduce costs, and grow your business.
                        </p>
                    </div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center">

                        {/* Left Column - Cards */}
                        <div className="space-y-6 md:space-y-8 flex flex-col justify-center">
                            <div className="group p-8 bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-tech-blue/10 hover:border-tech-blue/20 transition-all duration-500 hover:-translate-y-1">
                                <div className="w-14 h-14 bg-tech-blue/10 rounded-2xl flex items-center justify-center text-tech-blue mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <Heart size={28} fill="currentColor" className="opacity-20 absolute" />
                                    <Heart size={28} className="relative z-10" />
                                </div>
                                <h3 className="text-xl font-bold text-app-slate mb-3">Driven by Dedication</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    Our commitment goes beyond code. We treat your product with the same care as our own.
                                </p>
                            </div>

                            <div className="group p-8 bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-tech-blue/10 hover:border-tech-blue/20 transition-all duration-500 hover:-translate-y-1">
                                <div className="w-14 h-14 bg-tech-blue/10 rounded-2xl flex items-center justify-center text-tech-blue mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <Brain size={28} className="relative z-10" />
                                </div>
                                <h3 className="text-xl font-bold text-app-slate mb-3">AI-Enhanced Workflows</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    Leveraging modern AI to speed up development and ensure cutting-edge solutions.
                                </p>
                            </div>
                        </div>

                        {/* Center Column - Image */}
                        <div className="relative order-first lg:order-none mb-8 md:mb-12 lg:mb-0">
                            <div className="relative z-10 animate-float">
                                <img
                                    src="/man-image.webp" loading="lazy" decoding="async"
                                    alt="Why Dedic"
                                    className="w-full max-w-sm mx-auto object-contain drop-shadow-2xl"
                                />
                            </div>
                            {/* Decorative Rings behind image */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-slate-200/60 rounded-full -z-10"></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] border border-slate-100 rounded-full -z-20"></div>
                        </div>

                        {/* Right Column - Cards */}
                        <div className="space-y-6 md:space-y-8 flex flex-col justify-center">
                            <div className="group p-8 bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-tech-blue/10 hover:border-tech-blue/20 transition-all duration-500 hover:-translate-y-1">
                                <div className="w-14 h-14 bg-tech-blue/10 rounded-2xl flex items-center justify-center text-tech-blue mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <Shield size={28} className="relative z-10" />
                                </div>
                                <h3 className="text-xl font-bold text-app-slate mb-3">Enterprise Security</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    Built with top-tier security standards to keep your data and users safe at all times.
                                </p>
                            </div>

                            <div className="group p-8 bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-tech-blue/10 hover:border-tech-blue/20 transition-all duration-500 hover:-translate-y-1">
                                <div className="w-14 h-14 bg-tech-blue/10 rounded-2xl flex items-center justify-center text-tech-blue mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <Zap size={28} className="relative z-10" />
                                </div>
                                <h3 className="text-xl font-bold text-app-slate mb-3">Fast without Compromise</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    Optimized performance that doesn't sacrifice quality or reliability.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <Process />

            <Testimonials />

            {/* Closing CTA */}
            <section className="section-spacing px-4 md:px-6">
                <div className="container mx-auto max-w-4xl">
                    <div className="relative rounded-3xl overflow-hidden glass-panel py-10 md:py-16 px-6 md:px-16 text-center border-slate-200 group">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.05),transparent_70%)]"></div>

                        <div className="relative z-10 max-w-2xl mx-auto space-y-6 md:space-y-8">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-app-slate tracking-tighter leading-tight md:leading-none">
                                Ready to <span className="text-tech-blue">Grow?</span>
                            </h2>
                            <p className="text-base text-slate-500 font-medium leading-relaxed">
                                Stop leaving revenue on the table. Let's build a digital system that works for your business 24/7.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-2">
                                <Link href="/contact" className="px-10 py-5 bg-tech-blue hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-2xl shadow-tech-blue/30 text-sm uppercase tracking-widest group flex items-center justify-center">
                                    Book a Free Strategy Call <ArrowRight className="inline ml-2 group-hover:translate-x-2 transition-transform" />
                                </Link>
                                <Link href="/products" className="px-10 py-5 bg-white border border-slate-200 text-app-slate hover:bg-slate-50 font-black rounded-2xl transition-all text-sm uppercase tracking-widest flex items-center justify-center">
                                    View Case Studies
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
