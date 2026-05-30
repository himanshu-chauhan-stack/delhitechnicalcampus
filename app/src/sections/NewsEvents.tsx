import { useRef } from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';
import { useInView } from '@/hooks/useInView';
import { EVENTS } from '@/lib/data';

export default function NewsEvents() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.15 });

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-dtc-gray">
      <div className="section-container">
        <SectionTitle title="News & Events" />

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Event List */}
          <div className="space-y-0 border border-gray-200 rounded-xl overflow-hidden bg-white">
            {EVENTS.map((event, index) => (
              <a
                key={event.title}
                href={event.href}
                className={`flex items-center gap-4 p-4 hover:bg-dtc-gray/50 transition-colors group ${
                  index < EVENTS.length - 1 ? 'border-b border-gray-100' : ''
                } ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}
                style={{ transitionDelay: `${index * 100}ms`, transitionDuration: '500ms' }}
              >
                {/* Date Block */}
                <div className="flex-shrink-0 w-14 text-center">
                  <div className="text-xs font-medium text-dtc-navy uppercase">{event.month}</div>
                  <div className="text-xl font-serif text-dtc-orange">{event.day}</div>
                </div>

                {/* Event Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-dtc-muted mb-1">
                    <Clock className="w-3 h-3" />
                    <span>{event.time}</span>
                  </div>
                  <h3 className="text-sm font-medium text-dtc-navy group-hover:text-dtc-orange transition-colors line-clamp-2">
                    {event.title}
                  </h3>
                </div>
              </a>
            ))}

            <div className="p-4 text-center">
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-medium text-dtc-orange hover:text-dtc-orange-hover transition-colors"
              >
                View All
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Featured Image */}
          <div
            className={`hidden lg:block relative rounded-xl overflow-hidden transition-all duration-700 delay-300 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <img
              src="/assets/hero-2.jpg"
              alt="Featured Event"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dtc-navy/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="inline-block bg-dtc-orange text-white text-xs font-medium px-3 py-1 rounded-full mb-2">
                Featured
              </span>
              <h3 className="text-white font-serif text-xl">
                Deeksharambh 2024-25 — Student Orientation Programme
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
