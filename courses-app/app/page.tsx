import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function CatalogPage() {
  const courses = await prisma.course.findMany({
    where: { published: true },
    orderBy: { createdAt: 'asc' },
  });

  return (
    <main className="pt-32 pb-20 px-6 min-h-screen">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-20 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-tech-blue/10 rounded-full blur-[80px] -z-10" />
          <p className="text-tech-blue font-black text-[11px] uppercase tracking-[0.5em] mb-4">
            Dedic Courses
          </p>
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-app-slate to-tech-blue tracking-tighter mb-6">
            Master Courses
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
            Elevate your skills with curriculum designed for the future of technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/courses/${course.slug}`}
              className="group block relative bg-white rounded-3xl p-4 transition-all duration-500 hover:shadow-2xl hover:shadow-tech-blue/10 border border-slate-100 hover:border-tech-blue/30 overflow-hidden"
            >
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-6 bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={course.thumbnail || '/uiux-course-thumbnail.webp'}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
              <div className="px-2 pb-4">
                <h2 className="text-2xl font-bold text-app-slate leading-tight group-hover:text-tech-blue transition-colors mb-3">
                  {course.title}
                </h2>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl font-black text-app-slate">
                    ₹{(course.pricePaise / 100).toLocaleString('en-IN')}
                  </span>
                  {course.mrpPaise ? (
                    <>
                      <span className="text-sm font-bold text-slate-400 line-through">
                        ₹{(course.mrpPaise / 100).toLocaleString('en-IN')}
                      </span>
                      <span className="bg-red-500/10 text-red-500 px-2 py-0.5 rounded font-bold text-xs">
                        {Math.round(100 - (course.pricePaise / course.mrpPaise) * 100)}% OFF
                      </span>
                    </>
                  ) : null}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 text-slate-400 group-hover:bg-tech-blue/10 group-hover:text-tech-blue">
                      <Sparkles size={14} />
                    </span>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Beginner to Pro
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-app-slate group-hover:bg-tech-blue group-hover:text-white transition-all">
                    <ArrowRight size={18} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
