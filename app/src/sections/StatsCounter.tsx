import { useRef } from 'react';
import AnimatedCounter from '@/components/AnimatedCounter';
import { useInView } from '@/hooks/useInView';
import { STATS } from '@/lib/data';

export default function StatsCounter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.3 });

  return (
    <section ref={sectionRef} className="bg-dtc-navy grain-overlay py-14 md:py-16">
      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center transition-all duration-700 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="text-4xl md:text-5xl font-serif text-white mb-2">
                {index === 1 ? (
                  <span className="text-dtc-orange">
                    <AnimatedCounter end={parseInt(stat.value)} suffix={stat.suffix} />
                  </span>
                ) : (
                  <AnimatedCounter end={parseInt(stat.value)} suffix={stat.suffix} />
                )}
              </div>
              <div className="w-12 h-0.5 bg-white/30 mx-auto mb-3" />
              <p className="text-white/80 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
