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
