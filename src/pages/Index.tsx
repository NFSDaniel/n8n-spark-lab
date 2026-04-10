import { useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import MetricsCards from "@/components/landing/MetricsCards";
import AboutMe from "@/components/landing/AboutMe";
import Services from "@/components/landing/Services";
import TechStack from "@/components/landing/TechStack";
import Portfolio from "@/components/landing/Portfolio";
import HowItWorks from "@/components/landing/HowItWorks";
import ROICalculator from "@/components/landing/ROICalculator";
import Pricing from "@/components/landing/Pricing";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import FinalCTA from "@/components/landing/FinalCTA";
import SecurityBanner from "@/components/landing/SecurityBanner";
import Footer from "@/components/landing/Footer";
import CalendlyModal from "@/components/landing/CalendlyModal";
import VideoModal from "@/components/landing/VideoModal";
import WhatsAppButton from "@/components/landing/WhatsAppButton";

const Index = () => {
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <main>
      <Navbar onOpenCalendly={() => setCalendlyOpen(true)} />
      <Hero onOpenCalendly={() => setCalendlyOpen(true)} />
      <MetricsCards />
      <AboutMe />
      <Services />
      <TechStack />
      <Portfolio />
      <HowItWorks />
      <ROICalculator onOpenCalendly={() => setCalendlyOpen(true)} />
      <Pricing onOpenCalendly={() => setCalendlyOpen(true)} />
      <Testimonials />
      <FAQ />
      <FinalCTA onOpenCalendly={() => setCalendlyOpen(true)} />
      <SecurityBanner />
      <Footer />
      <WhatsAppButton />
      <CalendlyModal open={calendlyOpen} onClose={() => setCalendlyOpen(false)} />
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </main>
  );
};

export default Index;
