export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Course {
  title: string;
  intake: string;
  duration: string;
  href: string;
}

export interface WhyFeature {
  icon: string;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  suffix?: string;
  label: string;
}

export interface Event {
  day: string;
  month: string;
  time: string;
  title: string;
  href: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  branch: string;
  image: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about',
    children: [
      { label: 'About The Institute', href: '/about' },
      { label: 'Vision & Mission', href: '/about' },
      { label: 'Leadership', href: '/about' },
      { label: 'Director', href: '/about' },
      { label: 'Dean', href: '/about' },
      { label: 'Governing Body', href: '/about' },
      { label: 'Statutory Committees', href: '/about' },
      { label: 'Mandatory Disclosure', href: '/about' },
    ],
  },
  {
    label: 'Academics',
    href: '/academics',
    children: [
      { label: 'Courses Offered & Intake', href: '/academics' },
      { label: 'Departments', href: '/academics' },
      { label: 'Academic Dates & Schedules', href: '/academics' },
      { label: 'Syllabus', href: '/academics' },
      { label: 'Pedagogical Approaches', href: '/academics' },
      { label: 'Mentor-Mentee Program', href: '/academics' },
      { label: 'Examination', href: '/academics' },
    ],
  },
  {
    label: 'Admission',
    href: '/admission',
    children: [
      { label: 'Admission Procedure', href: '/admission' },
      { label: 'Payment Procedures', href: '/admission' },
      { label: 'Admission Brochure', href: '/admission' },
      { label: 'Notices', href: '/admission' },
      { label: 'Scholarship', href: '/admission' },
    ],
  },
  {
    label: 'Research & Innovation',
    href: '/academics',
    children: [
      { label: 'Overview', href: '/academics' },
      { label: 'Labs', href: '/academics' },
      { label: 'Publications', href: '/academics' },
      { label: 'Patents', href: '/academics' },
      { label: 'MOUs', href: '/academics' },
    ],
  },
  { label: 'E-Cell', href: 'https://ecelldtc.in/' },
  { label: 'Clubs', href: 'https://dtc-events-hub.vercel.app/' },
  {
    label: 'Training & Placements',
    href: '/placements',
    children: [
      { label: 'Overview', href: '/placements' },
      { label: 'Our Team', href: '/placements' },
      { label: 'Placement Policy', href: '/placements' },
      { label: 'Our Recruiters', href: '/placements' },
      { label: 'Placement Record', href: '/placements' },
    ],
  },
  {
    label: 'Campus Facilities',
    href: '/facilities',
    children: [
      { label: 'Center of Excellence', href: '/facilities' },
      { label: 'Smart Class Rooms', href: '/facilities' },
      { label: 'Library', href: '/facilities' },
      { label: 'Hostel', href: '/facilities' },
      { label: 'Medical Facilities', href: '/facilities' },
      { label: 'Transport Facilities', href: '/facilities' },
    ],
  },
];

export const COURSES: Course[] = [
  {
    title: 'B.Tech - Computer Science & Engineering (CSE)',
    intake: '360 Seats',
    duration: '4 Years',
    href: '/academics',
  },
  {
    title: 'B.Tech - Artificial Intelligence & Machine Learning (AI & ML)',
    intake: '60 Seats',
    duration: '4 Years',
    href: '/academics',
  },
  {
    title: 'B.Tech - Computer Science & Engineering (AI & ML)',
    intake: '120 Seats',
    duration: '4 Years',
    href: '/academics',
  },
  {
    title: 'B.Tech - Computer Science & Engineering (Data Science)',
    intake: '60 Seats',
    duration: '4 Years',
    href: '/academics',
  },
];

export const WHY_DTC_FEATURES: WhyFeature[] = [
  {
    icon: 'Award',
    title: 'A Grade Premier Institute',
    description: 'DTC has been awarded A/A+ grade for 5 consecutive years by GGSIPU',
  },
  {
    icon: 'ShieldCheck',
    title: 'National Board of Accreditation',
    description: 'Department of CSE is accredited by the NBA upto June 2027',
  },
  {
    icon: 'Trophy',
    title: 'All India 8th Rank in TOI Survey',
    description: 'DTC secured 8th rank in Times of India Survey (TOI) in 2020',
  },
  {
    icon: 'Wrench',
    title: 'Training & Workshops',
    description: 'DTC has collaborated with Autodesk Inc. for design software training',
  },
  {
    icon: 'Handshake',
    title: 'MOUs with Corporate Giants',
    description: 'The Institute has signed several MOUs with Corporate giants',
  },
  {
    icon: 'Wifi',
    title: 'Hostel Facility (Wi-Fi Zone)',
    description: 'Wi-fi enabled AC rooms with Triple Sharing facility',
  },
  {
    icon: 'Users',
    title: 'Student Societies & Clubs',
    description: 'There are 13 student societies formed under the SWC',
  },
  {
    icon: 'Bus',
    title: 'Urban Transport Facilities',
    description: 'The Institute extends buses from key metro stations in Delhi, Noida',
  },
];

export const STATS: Stat[] = [
  { value: '150', suffix: '+', label: 'Companies for Internship & Placements' },
  { value: '100', suffix: '+', label: 'Patents Published/Granted' },
  { value: '300', suffix: '+', label: 'Publications and Books Published' },
];

export const RECRUITERS = [
  'IBM', 'Deloitte', 'NIIT', 'TEKsystems', 'Infosys',
  'HCL', 'Cognizant', 'Wipro', 'Accenture', 'Capgemini',
  'TCS', 'Sapient',
];

export const PLACEMENTS: Stat[] = [
  { value: '250', suffix: '+', label: 'Placement Offers' },
  { value: '25', suffix: ' LPA', label: 'Maximum Package' },
  { value: '97', suffix: '+', label: 'Companies' },
  { value: '5', suffix: ' LPA', label: 'Average Package' },
  { value: '293', suffix: '+', label: 'Internship Offers' },
];

export const UNIVERSITIES = [
  'Politecnico Milano', 'University of Glasgow', 'University of Surrey',
  'BITS Pilani', 'University of South Australia', 'IIT Kharagpur',
  'University of Calgary', 'NIT Trichy', 'University of Leeds',
];

export const STARTUP_STATS: Stat[] = [
  { value: '9', suffix: '+', label: 'Number of Start-Ups' },
  { value: '9', suffix: ' Crore', label: 'Highest TurnOver' },
  { value: '19', suffix: ' Lakh', label: 'Average TurnOver' },
];

export const EVENTS: Event[] = [
  {
    day: '26',
    month: 'Apr',
    time: 'All day',
    title: 'Online session on INTELLECTUAL PROPERTY RIGHTS',
    href: '#',
  },
  {
    day: '23',
    month: 'Apr',
    time: '9:30 am - 5:00 pm',
    title: 'Mega Job Fair 2k26 "Get Your Dream Job"',
    href: '#',
  },
  {
    day: '21',
    month: 'Apr',
    time: '11:30 am - 5:00 pm',
    title: 'Speaker Session "COGNITIVE SKILL DEVELOPMENT FOR THE NEXT GENERATION"',
    href: '#',
  },
  {
    day: '16',
    month: 'Apr',
    time: 'All day',
    title: 'Industrial Visit at Mother Dairy',
    href: '#',
  },
  {
    day: '15',
    month: 'Apr',
    time: '12:00 pm - 1:30 pm',
    title: 'Speaker Session "Level Up Your Career: IT Trends, Higher Studies & Growth"',
    href: '#',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'From participating in college hackathons to securing a dream placement at Fractal Analytics with a CTC of 22 LPA, my journey at Delhi Technical Campus has been truly transformative. The faculty support, cutting-edge curriculum, and continuous encouragement shaped my skills and confidence.',
    name: 'Adeeba Naz',
    branch: 'CSE',
    image: '/assets/student-adeeba.jpg',
  },
  {
    quote: 'From the very first orientation session to my final year placement at IndiDino Ventures Pvt. Ltd. with a CTC of 14 LPA, my journey at DTC has been truly transformative. The exposure, hands-on learning, and constant support from faculty helped me evolve personally.',
    name: 'Sandeep Choudhary',
    branch: 'AIML',
    image: '/assets/student-sandeep.jpg',
  },
  {
    quote: 'Securing placements at DotPe Pvt. Ltd., Wattmonk Technology, and Aakaln IT Solution has been a remarkable milestone. The continuous guidance, skill development programs, and training sessions offered by the college played a vital role in preparing me.',
    name: 'Shagun Srivastava',
    branch: 'AIML',
    image: '/assets/student-shagun.jpg',
  },
  {
    quote: 'From the Student driven conference in 2016 to my final year and placement in ExtraMarks at CTC 12.5L, my student journey with DTC has been enriching, exciting and rewarding. I am highly indebted to the institute for providing such a versatile platform.',
    name: 'Abdul Shariq',
    branch: 'ECE',
    image: '/assets/student-abdul.jpg',
  },
  {
    quote: 'I feel very proud to announce that being placed in Karvy Stock Broking ltd became possible through wide range of exposure at DTC. I thank my college, professors and all those who helped me develop skills required for this opportunity.',
    name: 'Rakesh Kumar Rao',
    branch: 'MBA',
    image: '/assets/student-rakesh.jpg',
  },
  {
    quote: 'The institute provides great opportunity and exposure to the students. As an MBA student, I was a student coordinator of various academic and extracurricular activities. The institute organized a job fair and more than 12 MBA companies visited.',
    name: 'Sumit Rani',
    branch: 'MBA',
    image: '/assets/student-sumit.jpg',
  },
];

export const TOP_LINKS = [
  { label: 'UGC-DTBU', href: '#' },
  { label: 'Pay Fees Online', href: 'https://dtc.digiicampus.com/V2/#/home' },
  { label: 'Career', href: '/about' },
  { label: 'Alumni', href: '#' },
  { label: 'Grievance', href: '/about' },
  { label: 'Blogs', href: '/about' },
];

export const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://www.facebook.com/delhitech.in', icon: 'Facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/delhi_technical_campus/', icon: 'Instagram' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCRi20xkcs_MowQBlnGMr0Iw', icon: 'YouTube' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/delhi-technical-campus-greater-noida/', icon: 'LinkedIn' },
];
