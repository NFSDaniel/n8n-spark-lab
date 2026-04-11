import { useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import MetricsCards from "@/components/landing/MetricsCards";
import LogoCloud from "@/components/landing/LogoCloud";
import ProblemSection from "@/components/landing/ProblemSection";
import Services from "@/components/landing/Services";
import Portfolio from "@/components/landing/Portfolio";
import AboutMe from "@/components/landing/AboutMe";
import HowItWorks from "@/components/landing/HowItWorks";
import ROICalculator from "@/components/landing/ROICalculator";
import Pricing from "@/components/landing/Pricing";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";
import CalendlyModal from "@/components/landing/CalendlyModal";
import VideoModal from "@/components/landing/VideoModal";
import WhatsAppButton from "@/components/landing/WhatsAppButton";
import MobileStickyBar from "@/components/landing/MobileStickyBar";

const Index = () => {
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <main className="pb-16 md:pb-0">
      <Navbar onOpenCalendly={() => setCalendlyOpen(true)} />
      <Hero onOpenCalendly={() => setCalendlyOpen(true)} />
      <MetricsCards />
      <LogoCloud />
      <ProblemSection />
      <AboutMe />
      <Services />
      <Portfolio />
      <ROICalculator onOpenCalendly={() => setCalendlyOpen(true)} />
      <Testimonials />
      <HowItWorks />
      <Pricing onOpenCalendly={() => setCalendlyOpen(true)} />
      <FAQ />
      <FinalCTA onOpenCalendly={() => setCalendlyOpen(true)} />
      <Footer />
      <WhatsAppButton />
      <MobileStickyBar onOpenCalendly={() => setCalendlyOpen(true)} />
      <CalendlyModal open={calendlyOpen} onClose={() => setCalendlyOpen(false)} />
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </main>
  );
};

export default Index;
