import { useRef } from 'react';
import SectionTitle from '@/components/SectionTitle';
import { useInView } from '@/hooks/useInView';
import { UNIVERSITIES } from '@/lib/data';

export default function HigherStudies() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.2 });

  return (
    <section ref={sectionRef} className="py-14 md:py-16 bg-white border border-gray-200">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: Text */}
          <div
            className={`transition-all duration-700 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <SectionTitle title="Higher Studies" className="!text-left" />
            <p className="text-dtc-muted leading-relaxed -mt-4">
              Our graduates continue research and master's programs at leading universities 
              worldwide. DTC has MOUs with international institutions for student exchange 
              and dual degree programs.
            </p>
          </div>

          {/* Right: University Grid */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="grid grid-cols-3 gap-3">
              {UNIVERSITIES.map((uni, index) => (
                <div
                  key={uni}
                  className={`bg-white border border-gray-200 rounded-lg p-3 flex items-center justify-center aspect-[3/2] grayscale hover:grayscale-0 transition-all duration-300 hover:shadow-md ${
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${300 + index * 60}ms` }}
                >
                  <span className="text-[10px] md:text-xs font-medium text-dtc-navy/60 text-center leading-tight">
                    {uni}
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
