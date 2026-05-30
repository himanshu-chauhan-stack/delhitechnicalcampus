import { useRef, useState } from 'react';
import { Award, ShieldCheck, Trophy, Wrench, Handshake, Wifi, Users, Bus } from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';
import { useInView } from '@/hooks/useInView';
import { WHY_DTC_FEATURES } from '@/lib/data';

const iconMap: Record<string, React.ReactNode> = {
  Award: <Award className="w-6 h-6" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  Trophy: <Trophy className="w-6 h-6" />,
  Wrench: <Wrench className="w-6 h-6" />,
  Handshake: <Handshake className="w-6 h-6" />,
  Wifi: <Wifi className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  Bus: <Bus className="w-6 h-6" />,
};

export default function WhyDTCSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.15 });
  const [activeDot, setActiveDot] = useState(0);

  // Split features into pages of 4 for mobile carousel
  const pages = [
    WHY_DTC_FEATURES.slice(0, 4),
    WHY_DTC_FEATURES.slice(4, 8),
  ];

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-dtc-gray">
      <div className="section-container">
        <SectionTitle title="Why DTC?" />

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_DTC_FEATURES.map((feature, index) => (
            <div
              key={feature.title}
              className={`bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-dtc-gray rounded-full flex items-center justify-center text-dtc-navy">
                {iconMap[feature.icon]}
              </div>
              <h3 className="font-medium text-dtc-text text-sm mb-2">{feature.title}</h3>
              <p className="text-xs text-dtc-muted leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="grid grid-cols-2 gap-4">
            {pages[activeDot].map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-xl p-5 text-center shadow-sm"
              >
                <div className="w-12 h-12 mx-auto mb-3 bg-dtc-gray rounded-full flex items-center justify-center text-dtc-navy">
                  {iconMap[feature.icon]}
                </div>
                <h3 className="font-medium text-dtc-text text-xs mb-1.5">{feature.title}</h3>
                <p className="text-[11px] text-dtc-muted leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {pages.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveDot(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === activeDot ? 'bg-dtc-orange w-6' : 'bg-gray-300'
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
