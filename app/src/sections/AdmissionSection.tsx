import { useRef, useState } from 'react';
import { Play, CheckCircle } from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';
import { useInView } from '@/hooks/useInView';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const courses = [
  'B.Tech CSE',
  'B.Tech AI & ML',
  'B.Tech Data Science',
  'BCA',
  'MBA',
  'BBA',
];

const states = [
  'Delhi', 'Uttar Pradesh', 'Haryana', 'Rajasthan', 'Punjab',
  'Himachal Pradesh', 'Uttarakhand', 'Bihar', 'Madhya Pradesh',
];

export default function AdmissionSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { threshold: 0.15 });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section ref={sectionRef} id="admission" className="py-16 md:py-20 bg-dtc-gray">
      <div className="section-container">
        <SectionTitle title="Admission Now" />

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Video/Image */}
          <div
            className={`relative rounded-xl overflow-hidden shadow-xl group transition-all duration-700 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <img
              src="/assets/admission-building.jpg"
              alt="Campus Building"
              className="w-full h-full object-cover min-h-[300px] group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dtc-navy/60 via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                <Play className="w-6 h-6 text-dtc-navy ml-1" fill="currentColor" />
              </div>
            </div>
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <img src="/assets/dtc-logo.png" alt="DTC" className="h-10 w-10" />
              <img src="/assets/ggsipu-logo.png" alt="GGSIPU" className="h-10 w-10" />
            </div>
          </div>

          {/* Right: Form */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              {/* Orange Header */}
              <div className="bg-dtc-orange px-6 py-4">
                <h3 className="text-white font-medium text-lg">
                  Empowering Leaders of Tomorrow!
                </h3>
                <p className="text-white/90 text-sm">Start From Here. Enroll Now</p>
              </div>

              {/* Form Body */}
              <div className="p-6">
                {submitted ? (
                  <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg text-green-700">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                    <p className="text-sm">
                      Thanks for contacting us! We will be in touch with you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Select required>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Preferred Course" />
                      </SelectTrigger>
                      <SelectContent>
                        {courses.map((course) => (
                          <SelectItem key={course} value={course.toLowerCase().replace(/\s/g, '-')}>
                            {course}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Input type="text" placeholder="Student Name" required />
                    <Input type="email" placeholder="Enter Email" required />

                    <div className="flex gap-3">
                      <div className="w-20 flex-shrink-0">
                        <Input value="+91" disabled className="bg-gray-50 text-center" />
                      </div>
                      <Input type="tel" placeholder="Mobile No." className="flex-1" required />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select State" />
                        </SelectTrigger>
                        <SelectContent>
                          {states.map((state) => (
                            <SelectItem key={state} value={state.toLowerCase()}>
                              {state}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select City" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="delhi">Delhi</SelectItem>
                          <SelectItem value="noida">Noida</SelectItem>
                          <SelectItem value="greater-noida">Greater Noida</SelectItem>
                          <SelectItem value="ghaziabad">Ghaziabad</SelectItem>
                          <SelectItem value="gurugram">Gurugram</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-dtc-navy hover:bg-dtc-navy-light text-white py-3 h-auto"
                    >
                      REGISTER
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
