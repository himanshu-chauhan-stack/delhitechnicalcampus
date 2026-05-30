import { useRef } from 'react';
import AnimatedCounter from '@/components/AnimatedCounter';
import SectionTitle from '@/components/SectionTitle';
import { useInView } from '@/hooks/useInView';
import { STARTUP_STATS } from '@/lib/data';

export default function StartupsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.3 });

  return (
    <section ref={sectionRef} className="py-14 md:py-16 bg-white border border-gray-200">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: Title */}
          <div
            className={`transition-all duration-700 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <SectionTitle title="Start-Ups" className="!text-left !mb-4" />
            <p className="text-dtc-muted leading-relaxed">
              Our incubation center supports student entrepreneurs with mentorship, 
              funding opportunities, and access to industry networks.
            </p>
          </div>

          {/* Right: Stats */}
          <div
            className={`grid grid-cols-3 gap-6 transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            {STARTUP_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-xl md:text-2xl font-serif text-dtc-navy mb-1">
                  <AnimatedCounter
                    end={parseInt(stat.value)}
                    suffix={stat.suffix}
                    duration={2000}
                  />
                </div>
                <p className="text-[11px] text-dtc-muted leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
