import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { ContactSection } from './components/ContactSection';
import { CoursesSection } from './components/CoursesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { QuotesCarousel } from './components/QuotesCarousel';
import { TeacherSection } from './components/TeacherSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  const [selectedStandard, setSelectedStandard] = useState('5th Standard');

  const handleSelectCourse = useCallback((standard: string) => {
    setSelectedStandard(standard);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FBF6EE] text-[#2B1416]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CoursesSection onSelectCourse={handleSelectCourse} />
        <TeacherSection />
        <WhyChooseUsSection />
        <QuotesCarousel />
        <AdmissionsSection />
        <ContactSection selectedStandard={selectedStandard} />
      </main>
      <Footer />
    </div>
  );
}
