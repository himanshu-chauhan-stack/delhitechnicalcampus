import InnerPageLayout from './InnerPageLayout';
import { TrendingUp, Building2, Users2, BarChart3 } from 'lucide-react';
import AnimatedCounter from '@/components/AnimatedCounter';
import { RECRUITERS } from '@/lib/data';

const stats = [
  { value: 250, suffix: '+', label: 'Placement Offers', icon: <TrendingUp className="w-6 h-6" /> },
  { value: 25, suffix: ' LPA', label: 'Maximum Package', icon: <BarChart3 className="w-6 h-6" /> },
  { value: 97, suffix: '+', label: 'Companies', icon: <Building2 className="w-6 h-6" /> },
  { value: 293, suffix: '+', label: 'Internship Offers', icon: <Users2 className="w-6 h-6" /> },
];

export default function PlacementsPage() {
  return (
    <InnerPageLayout title="Training & Placements" breadcrumb="Placements">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-dtc-navy rounded-xl p-5 text-center text-white"
          >
            <div className="w-12 h-12 mx-auto mb-3 bg-white/10 rounded-full flex items-center justify-center">
              {stat.icon}
            </div>
            <div className="text-2xl font-serif text-dtc-orange mb-1">
              <AnimatedCounter end={stat.value} suffix={stat.suffix} />
            </div>
            <p className="text-xs text-white/80">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recruiters */}
      <div className="mb-12">
        <h2 className="font-serif text-2xl text-dtc-navy mb-6">Our Recruiters</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {RECRUITERS.map((company) => (
            <div
              key={company}
              className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-center aspect-[3/1] hover:shadow-md transition-shadow"
            >
              <span className="text-sm font-semibold text-dtc-navy/60">{company}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Placement Policy */}
      <div className="bg-dtc-gray rounded-xl p-6">
        <h2 className="font-serif text-xl text-dtc-navy mb-4">Placement Policy</h2>
        <ul className="space-y-3 text-sm text-dtc-muted">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-dtc-orange rounded-full mt-1.5 flex-shrink-0" />
            All final year students are eligible for campus placement.
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-dtc-orange rounded-full mt-1.5 flex-shrink-0" />
            Students placed in one company can opt for higher package companies.
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-dtc-orange rounded-full mt-1.5 flex-shrink-0" />
            Pre-placement training is mandatory for all registered students.
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 bg-dtc-orange rounded-full mt-1.5 flex-shrink-0" />
            Students must maintain minimum 60% aggregate to participate.
          </li>
        </ul>
      </div>
    </InnerPageLayout>
  );
}
