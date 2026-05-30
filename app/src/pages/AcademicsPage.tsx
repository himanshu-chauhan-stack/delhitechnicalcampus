import InnerPageLayout from './InnerPageLayout';
import { GraduationCap, BookOpen, Calendar, FileText, UserCheck } from 'lucide-react';

const programs = [
  {
    title: 'B.Tech - Computer Science & Engineering (CSE)',
    intake: '360 Seats',
    duration: '4 Years',
    description: 'Comprehensive program covering algorithms, data structures, software engineering, and emerging technologies.',
  },
  {
    title: 'B.Tech - Artificial Intelligence & Machine Learning',
    intake: '60 Seats',
    duration: '4 Years',
    description: 'Specialized program focused on AI/ML algorithms, deep learning, neural networks, and data science.',
  },
  {
    title: 'B.Tech - CSE (AI & ML)',
    intake: '120 Seats',
    duration: '4 Years',
    description: 'Combined CSE foundation with specialized AI & ML coursework and practical applications.',
  },
  {
    title: 'B.Tech - CSE (Data Science)',
    intake: '60 Seats',
    duration: '4 Years',
    description: 'Program focused on big data analytics, statistical modeling, and data-driven decision making.',
  },
];

const resources = [
  { icon: <BookOpen className="w-5 h-5" />, title: 'Syllabus', desc: 'Updated curriculum as per GGSIPU norms' },
  { icon: <Calendar className="w-5 h-5" />, title: 'Academic Calendar', desc: 'Important dates and examination schedules' },
  { icon: <FileText className="w-5 h-5" />, title: 'Study Material', desc: 'Access to e-books and learning resources' },
  { icon: <UserCheck className="w-5 h-5" />, title: 'Mentor-Mentee', desc: 'Personalized guidance for every student' },
];

export default function AcademicsPage() {
  return (
    <InnerPageLayout title="Academics" breadcrumb="Academics">
      {/* Programs */}
      <div className="mb-12">
        <h2 className="font-serif text-2xl text-dtc-navy mb-6 flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-dtc-orange" />
          Courses Offered & Intake
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {programs.map((program) => (
            <div
              key={program.title}
              className="bg-dtc-gray rounded-xl p-6 hover:shadow-lg transition-shadow"
            >
              <h3 className="font-medium text-dtc-navy mb-2">{program.title}</h3>
              <div className="flex gap-4 text-sm text-dtc-muted mb-3">
                <span>Intake: {program.intake}</span>
                <span>Duration: {program.duration}</span>
              </div>
              <p className="text-sm text-dtc-muted">{program.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Resources */}
      <div>
        <h2 className="font-serif text-2xl text-dtc-navy mb-6">Academic Resources</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {resources.map((resource) => (
            <div
              key={resource.title}
              className="bg-white border border-gray-200 rounded-xl p-5 text-center hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 mx-auto mb-3 bg-dtc-orange/10 rounded-full flex items-center justify-center text-dtc-orange">
                {resource.icon}
              </div>
              <h3 className="font-medium text-sm text-dtc-navy mb-1">{resource.title}</h3>
              <p className="text-xs text-dtc-muted">{resource.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </InnerPageLayout>
  );
}
