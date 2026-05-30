import { Routes, Route } from 'react-router-dom';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import AcademicsPage from '@/pages/AcademicsPage';
import AdmissionPage from '@/pages/AdmissionPage';
import PlacementsPage from '@/pages/PlacementsPage';
import FacilitiesPage from '@/pages/FacilitiesPage';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopBar />
      <Header />
      <Navbar />
      {children}
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/academics" element={<AcademicsPage />} />
        <Route path="/admission" element={<AdmissionPage />} />
        <Route path="/placements" element={<PlacementsPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Layout>
  );
}
