import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { ContactSection } from './components/ContactSection';
import { CoursesSection } from './components/CoursesSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { QuotesCarousel } from './components/QuotesCarousel';
import { TeacherSection } from './components/TeacherSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  const [selectedStandard, setSelectedStandard] = useState('5th Standard');
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
    subtitle: string;
  } | null>(null);

  const handleSelectCourse = useCallback((standard: string) => {
    setSelectedStandard(standard);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleInspectPhoto = useCallback(
    (src: string, title: string, subtitle: string) => {
      setLightboxImage({ src, title, subtitle });
    },
    [],
  );

  return (
    <div className="min-h-screen bg-[#FBF6EE] text-[#2B1416]">
      <Navbar />
      <main>
        <HeroSection onInspectPhoto={handleInspectPhoto} />
        <AboutSection onInspectPhoto={handleInspectPhoto} />
        <CoursesSection onSelectCourse={handleSelectCourse} />
        <TeacherSection onInspectPhoto={handleInspectPhoto} />
        <WhyChooseUsSection />
        <QuotesCarousel />
        <GallerySection onInspectPhoto={handleInspectPhoto} />
        <AdmissionsSection />
        <ContactSection selectedStandard={selectedStandard} />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <LightboxModal
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
