import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';
import { useInView } from '@/hooks/useInView';
import { COURSES } from '@/lib/data';

export default function FeaturedCourses() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.15 });

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-dtc-gray">
      <div className="section-container">
        <SectionTitle title="Our Featured Courses" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COURSES.map((course, index) => (
            <div
              key={course.title}
              className={`card-navy flex flex-col transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex-1">
                <h3 className="font-serif text-lg mb-3 leading-snug">{course.title}</h3>
                <div className="space-y-1.5 text-white/80 text-sm">
                  <p>Intake: {course.intake}</p>
                  <p>Duration: {course.duration}</p>
                </div>
              </div>
              <a
                href={course.href}
                className="mt-6 inline-flex items-center gap-2 bg-dtc-orange hover:bg-dtc-orange-hover text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors w-fit"
              >
                Learn More
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
