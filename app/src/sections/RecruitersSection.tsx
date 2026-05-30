import { useRef } from 'react';
import SectionTitle from '@/components/SectionTitle';
import { useInView } from '@/hooks/useInView';
import { RECRUITERS } from '@/lib/data';

export default function RecruitersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.2 });

  return (
    <section ref={sectionRef} className="py-14 md:py-16 bg-white border border-gray-200 rounded-none">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: Text */}
          <div
            className={`transition-all duration-700 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <SectionTitle title="Our Recruiters" className="!text-left" />
            <p className="text-dtc-muted leading-relaxed -mt-4">
              We partner with organizations that value problem-solvers. Our students intern and 
              launch careers across product, consulting, and research teams at top companies.
            </p>
          </div>

          {/* Right: Logo Grid */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
              {RECRUITERS.map((company, index) => (
                <div
                  key={company}
                  className={`aspect-[3/1] bg-white border border-gray-100 rounded-lg flex items-center justify-center px-3 py-2 grayscale hover:grayscale-0 transition-all duration-300 hover:shadow-md ${
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${300 + index * 50}ms` }}
                >
                  <span className="text-xs md:text-sm font-semibold text-dtc-navy/70 text-center leading-tight">
                    {company}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
