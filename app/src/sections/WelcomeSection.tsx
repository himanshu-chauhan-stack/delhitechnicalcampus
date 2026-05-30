import { useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

export default function WelcomeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.2 });

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-dtc-gray">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: Video Thumbnail */}
          <div
            className={`relative rounded-2xl overflow-hidden shadow-xl group cursor-pointer transition-all duration-700 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <img
              src="/assets/asset_8.jpg"
              alt="Campus Amphitheater"
              className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 md:w-8 md:h-8 text-dtc-navy ml-1" fill="currentColor" />
              </div>
            </div>
          </div>

          {/* Right: Text Content */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="inline-block bg-dtc-orange/10 text-dtc-orange text-xs font-semibold px-3 py-1 rounded-full mb-4">
              EST. 2008
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-dtc-navy mb-4">
              Welcome to Delhi Technical Campus
            </h2>
            <p className="text-dtc-muted leading-relaxed mb-4">
              Promoted by the founders of Mayoor School, Noida (in collaboration with GC MAYO College, Ajmer), 
              Delhi Technical Campus provides the most sought after programmes affiliated to Guru Gobind Singh 
              Indraprastha University. The institute imparts technical education in the fields of engineering, 
              architecture and management.
            </p>
            <p className="text-dtc-muted leading-relaxed mb-6">
              We maintain a young and vibrant all-round approach to ensure that the Delhi-Tech experience 
              is high quality and most constructive for every student.
            </p>
            <button
              onClick={() => {
                const el = document.getElementById('admission');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-outline"
            >
              360&deg; Campus Tour
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
