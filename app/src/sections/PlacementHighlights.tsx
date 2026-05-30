import { useRef } from 'react';
import AnimatedCounter from '@/components/AnimatedCounter';
import SectionTitle from '@/components/SectionTitle';
import { useInView } from '@/hooks/useInView';
import { PLACEMENTS } from '@/lib/data';

export default function PlacementHighlights() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.2 });

  return (
    <section ref={sectionRef} className="py-14 md:py-16 bg-white border border-gray-200">
      <div className="section-container">
        <SectionTitle title="Placements Highlights" />

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 mt-8">
          {PLACEMENTS.map((item, index) => (
            <div
              key={item.label}
              className={`text-center transition-all duration-500 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-2xl md:text-3xl font-serif text-dtc-navy mb-1">
                <AnimatedCounter
                  end={parseInt(item.value)}
                  suffix={item.suffix}
                  duration={2500}
                />
              </div>
              <div className="w-10 h-0.5 bg-dtc-orange mx-auto mb-2" />
              <p className="text-xs text-dtc-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
