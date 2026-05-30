import InnerPageLayout from './InnerPageLayout';
import { ClipboardList, CreditCard, FileDown, Bell, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = [
  { step: 1, title: 'Online Application', desc: 'Fill out the online application form with your personal and academic details.' },
  { step: 2, title: 'Document Upload', desc: 'Upload required documents including mark sheets, ID proof, and photographs.' },
  { step: 3, title: 'Application Fee', desc: 'Pay the non-refundable application fee through online payment gateway.' },
  { step: 4, title: 'Entrance Exam', desc: 'Appear for the CET conducted by GGSIPU or qualifying exam as applicable.' },
  { step: 5, title: 'Counseling', desc: 'Participate in the counseling process for seat allotment.' },
];

const quickLinks = [
  { icon: <FileDown className="w-5 h-5" />, title: 'Admission Brochure', desc: 'Download detailed information' },
  { icon: <CreditCard className="w-5 h-5" />, title: 'Payment Procedures', desc: 'Fee structure and payment options' },
  { icon: <Bell className="w-5 h-5" />, title: 'Notices', desc: 'Latest admission notifications' },
  { icon: <Gift className="w-5 h-5" />, title: 'Scholarship', desc: 'Available scholarship programs' },
];

export default function AdmissionPage() {
  return (
    <InnerPageLayout title="Admission" breadcrumb="Admission">
      {/* Procedure */}
      <div className="mb-12">
        <h2 className="font-serif text-2xl text-dtc-navy mb-6 flex items-center gap-2">
          <ClipboardList className="w-6 h-6 text-dtc-orange" />
          Admission Procedure
        </h2>
        <div className="space-y-4">
          {steps.map((s) => (
            <div
              key={s.step}
              className="flex gap-4 bg-dtc-gray rounded-xl p-5"
            >
              <div className="w-10 h-10 bg-dtc-orange rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {s.step}
              </div>
              <div>
                <h3 className="font-medium text-dtc-navy mb-1">{s.title}</h3>
                <p className="text-sm text-dtc-muted">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="font-serif text-2xl text-dtc-navy mb-6">Quick Links</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map((link) => (
            <div
              key={link.title}
              className="bg-white border border-gray-200 rounded-xl p-5 text-center hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="w-12 h-12 mx-auto mb-3 bg-dtc-navy/5 rounded-full flex items-center justify-center text-dtc-navy">
                {link.icon}
              </div>
              <h3 className="font-medium text-sm text-dtc-navy mb-1">{link.title}</h3>
              <p className="text-xs text-dtc-muted">{link.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-12 text-center p-8 bg-dtc-navy rounded-xl">
        <h3 className="font-serif text-2xl text-white mb-3">Ready to Join DTC?</h3>
        <p className="text-white/80 text-sm mb-6">
          Take the first step towards a successful engineering career.
        </p>
        <Button
          onClick={() => {
            const el = document.getElementById('admission');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="bg-dtc-orange hover:bg-dtc-orange-hover text-white px-8 py-3 h-auto"
        >
          Apply Now
        </Button>
      </div>
    </InnerPageLayout>
  );
}
