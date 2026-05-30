import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const cards = [
  {
    title: 'Campus Life',
    subtitle: 'Fueling Minds, Firing Passions — Welcome to DTC Campus Life',
    image: '/assets/campus-life.jpg',
    href: '/facilities',
  },
  {
    title: 'Center of Excellence',
    subtitle: 'State-of-the-art labs and innovation centers',
    image: '/assets/center-excellence.jpg',
    href: '/facilities',
  },
  {
    title: 'Student Achievement',
    subtitle: 'Celebrating our students\' remarkable success stories',
    image: '/assets/student-achievement.jpg',
    href: '/placements',
  },
];

export default function CampusLifeCards() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.15 });

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-dtc-gray">
      <div className="section-container">
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <a
              key={card.title}
              href={card.href}
              className={`group relative rounded-xl overflow-hidden shadow-lg aspect-[3/4] md:aspect-[4/5] transition-all duration-600 hover:-translate-y-1 hover:shadow-2xl ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Background Image */}
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
                <h3 className="font-serif text-xl md:text-2xl text-white mb-1">
                  {card.title}
                </h3>
                <p className="text-white/80 text-xs md:text-sm mb-4 line-clamp-2">
                  {card.subtitle}
                </p>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 bg-dtc-orange text-white text-xs font-medium px-4 py-2 rounded-md group-hover:bg-dtc-orange-hover transition-colors">
                    Read More
                    <ArrowRight className="w-3 h-3" />
                  </span>
                  <span className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white group-hover:bg-dtc-orange transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
