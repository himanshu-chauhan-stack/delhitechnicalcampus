import HeroSlider from '@/sections/HeroSlider';
import WelcomeSection from '@/sections/WelcomeSection';
import FeaturedCourses from '@/sections/FeaturedCourses';
import WhyDTCSection from '@/sections/WhyDTCSection';
import StatsCounter from '@/sections/StatsCounter';
import RecruitersSection from '@/sections/RecruitersSection';
import PlacementHighlights from '@/sections/PlacementHighlights';
import HigherStudies from '@/sections/HigherStudies';
import StartupsSection from '@/sections/StartupsSection';
import NewsEvents from '@/sections/NewsEvents';
import CampusLifeCards from '@/sections/CampusLifeCards';
import AdmissionSection from '@/sections/AdmissionSection';
import Testimonials from '@/sections/Testimonials';

export default function HomePage() {
  return (
    <main>
      <HeroSlider />
      <WelcomeSection />
      <FeaturedCourses />
      <WhyDTCSection />
      <StatsCounter />
      <RecruitersSection />
      <PlacementHighlights />
      <HigherStudies />
      <StartupsSection />
      <NewsEvents />
      <CampusLifeCards />
      <AdmissionSection />
      <Testimonials />
    </main>
  );
}
