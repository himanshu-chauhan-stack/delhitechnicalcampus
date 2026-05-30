import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  { id: 1, image: '/assets/hero-1.jpg', alt: 'DTC Campus Amphitheater' },
  { id: 2, image: '/assets/hero-2.jpg', alt: 'Deeksharambh Orientation' },
  { id: 3, image: '/assets/hero-3.jpg', alt: 'Modern Campus Building' },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden bg-dtc-navy">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dtc-navy/60 via-transparent to-transparent" />
        </div>
      ))}

      {/* Overlay Content */}
      <div className="absolute inset-0 flex items-end">
        <div className="section-container pb-16 md:pb-20">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-3 drop-shadow-lg">
              Delhi Technical Campus
            </h2>
            <p className="text-white/90 text-sm md:text-base mb-6 drop-shadow">
              Top engineering college in Greater Noida — affiliated to GGSIPU, approved by AICTE & Council of Architecture
            </p>
            <button
              onClick={() => {
                const el = document.getElementById('admission');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary"
            >
              Apply Now
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              index === current
                ? 'bg-dtc-orange w-8'
                : 'bg-white/60 hover:bg-white'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
