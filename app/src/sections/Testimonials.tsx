import { useRef, useState } from 'react';
import { Quote } from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';
import { useInView } from '@/hooks/useInView';
import { TESTIMONIALS } from '@/lib/data';

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.15 });
  const [activePage, setActivePage] = useState(0);

  const pages = [
    TESTIMONIALS.slice(0, 3),
    TESTIMONIALS.slice(3, 6),
  ];

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-dtc-gray">
      <div className="section-container">
        <SectionTitle title="Students Speak" />

        {/* Desktop: Show all */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`bg-dtc-navy rounded-xl p-6 text-white transition-all duration-500 hover:-translate-y-1 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              {/* Quote Icon */}
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mb-4">
                <Quote className="w-5 h-5 text-white/80" />
              </div>

              {/* Quote Text */}
              <p className="text-white/90 text-sm leading-relaxed mb-6 line-clamp-5">
                "{testimonial.quote}"
              </p>

              {/* Student Info */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white/20"
                />
                <div>
                  <h4 className="font-medium text-sm">{testimonial.name}</h4>
                  <p className="text-white/60 text-xs">{testimonial.branch}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: Carousel */}
        <div className="md:hidden">
          <div className="grid grid-cols-1 gap-4">
            {pages[activePage].map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-dtc-navy rounded-xl p-5 text-white"
              >
                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center mb-3">
                  <Quote className="w-4 h-4 text-white/80" />
                </div>
                <p className="text-white/90 text-xs leading-relaxed mb-4 line-clamp-4">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
                  />
                  <div>
                    <h4 className="font-medium text-xs">{testimonial.name}</h4>
                    <p className="text-white/60 text-[11px]">{testimonial.branch}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {pages.map((_, index) => (
              <button
                key={index}
                onClick={() => setActivePage(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === activePage ? 'bg-dtc-orange w-6' : 'bg-gray-300'
                }`}
                aria-label={`Page ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
