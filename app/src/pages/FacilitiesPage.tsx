import InnerPageLayout from './InnerPageLayout';
import { Building2, Wifi, BookOpen, Bed, Stethoscope, Bus } from 'lucide-react';

const facilities = [
  {
    icon: <Building2 className="w-6 h-6" />,
    title: 'Center of Excellence',
    description: 'State-of-the-art research centers and innovation labs equipped with latest technology and tools for advanced learning and research.',
  },
  {
    icon: <Wifi className="w-6 h-6" />,
    title: 'Smart Class Rooms',
    description: 'Technology-enabled classrooms with interactive whiteboards, projectors, and high-speed internet connectivity.',
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: 'Library',
    description: 'Well-stocked library with over 50,000 books, digital resources, and access to leading online journals and databases.',
  },
  {
    icon: <Bed className="w-6 h-6" />,
    title: 'Hostel Facility',
    description: 'Separate hostels for boys and girls with AC rooms, Wi-Fi, mess facility, and 24/7 security. Triple sharing accommodation available.',
  },
  {
    icon: <Stethoscope className="w-6 h-6" />,
    title: 'Medical Facilities',
    description: 'On-campus medical room with qualified nurse and doctor on call. Regular health checkups organized for students.',
  },
  {
    icon: <Bus className="w-6 h-6" />,
    title: 'Transport Facilities',
    description: 'Fleet of buses covering major routes from Delhi, Noida, and Greater Noida. Safe and comfortable transportation.',
  },
];

export default function FacilitiesPage() {
  return (
    <InnerPageLayout title="Campus Facilities" breadcrumb="Campus Facilities">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {facilities.map((facility) => (
          <div
            key={facility.title}
            className="bg-dtc-gray rounded-xl p-6 hover:shadow-lg transition-shadow"
          >
            <div className="w-14 h-14 bg-dtc-navy rounded-full flex items-center justify-center text-white mb-4">
              {facility.icon}
            </div>
            <h3 className="font-serif text-lg text-dtc-navy mb-3">{facility.title}</h3>
            <p className="text-sm text-dtc-muted leading-relaxed">{facility.description}</p>
          </div>
        ))}
      </div>
    </InnerPageLayout>
  );
}
