import InnerPageLayout from './InnerPageLayout';
import { Award, Target, Users, BookOpen } from 'lucide-react';

const sections = [
  {
    icon: <Award className="w-6 h-6" />,
    title: 'About The Institute',
    content: 'Delhi Technical Campus (DTC) was established in 2008 under the aegis of the Delhi Technical Campus Society. The institute is affiliated to Guru Gobind Singh Indraprastha University (GGSIPU), New Delhi and is approved by AICTE and Council of Architecture. DTC offers undergraduate and postgraduate programs in Engineering, Architecture, and Management.',
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Vision & Mission',
    content: 'Our vision is to become a premier technical institution recognized for excellence in education, research, and innovation. Our mission is to provide quality technical education that prepares students for professional careers and lifelong learning, fostering innovation and entrepreneurship.',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Leadership',
    content: 'DTC is governed by a distinguished team of academicians and industry professionals. The Governing Body comprises eminent personalities from education, industry, and government sectors who guide the strategic direction of the institution.',
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: 'Mandatory Disclosure',
    content: 'As per AICTE norms, DTC maintains complete transparency in its operations. All information regarding intake capacity, faculty strength, infrastructure, and placement records is regularly updated and available for public access.',
  },
];

export default function AboutPage() {
  return (
    <InnerPageLayout title="About Us" breadcrumb="About Us">
      <div className="grid md:grid-cols-2 gap-8">
        {sections.map((section) => (
          <div
            key={section.title}
            className="bg-dtc-gray rounded-xl p-6 hover:shadow-lg transition-shadow"
          >
            <div className="w-12 h-12 bg-dtc-navy rounded-full flex items-center justify-center text-white mb-4">
              {section.icon}
            </div>
            <h3 className="font-serif text-xl text-dtc-navy mb-3">{section.title}</h3>
            <p className="text-dtc-muted text-sm leading-relaxed">{section.content}</p>
          </div>
        ))}
      </div>

      {/* Stats Row */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { value: '15+', label: 'Years of Excellence' },
          { value: '5000+', label: 'Students Enrolled' },
          { value: '200+', label: 'Faculty Members' },
          { value: '50+', label: 'Acres Campus' },
        ].map((stat) => (
          <div key={stat.label} className="text-center p-4 bg-dtc-navy rounded-xl text-white">
            <div className="text-2xl font-serif text-dtc-orange mb-1">{stat.value}</div>
            <p className="text-xs text-white/80">{stat.label}</p>
          </div>
        ))}
      </div>
    </InnerPageLayout>
  );
}
