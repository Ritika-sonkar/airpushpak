import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/layout/Chatbot";

import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TourSection from "@/components/sections/TourSection";
import FleetSection from "@/components/sections/FleetSection";
import PrivateJetSection from "@/components/sections/PrivateJetSection";
import SafetySection from "@/components/sections/SafetySection";
import ContactSection from "@/components/sections/ContactSection";
import Serve from "@/components/sections/Serve";

const Index = () => {
  return (
    <>
      <Navbar />

      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TourSection />
      <PrivateJetSection />
      <FleetSection />
      <SafetySection />
      <ContactSection />
      <Serve />

      <Footer />
      <Chatbot />
    </>
  );
};

export default Index;
