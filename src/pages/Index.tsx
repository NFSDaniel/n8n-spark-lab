import { useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import TrustBar from "@/components/landing/TrustBar";
import Services from "@/components/landing/Services";
import Portfolio from "@/components/landing/Portfolio";
import HowItWorks from "@/components/landing/HowItWorks";
import Pricing from "@/components/landing/Pricing";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";
import CalendlyModal from "@/components/landing/CalendlyModal";
import VideoModal from "@/components/landing/VideoModal";
import WhatsAppButton from "@/components/landing/WhatsAppButton";

const Index = () => {
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <Navbar onOpenCalendly={() => setCalendlyOpen(true)} />
      <Hero onOpenCalendly={() => setCalendlyOpen(true)} />
      <TrustBar />
      <Services />
      <Portfolio onOpenVideo={() => setVideoOpen(true)} />
      <HowItWorks />
      <Pricing onOpenCalendly={() => setCalendlyOpen(true)} />
      <Testimonials />
      <FAQ />
      <FinalCTA onOpenCalendly={() => setCalendlyOpen(true)} />
      <Footer />
      <WhatsAppButton />
      <CalendlyModal open={calendlyOpen} onClose={() => setCalendlyOpen(false)} />
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </>
  );
};

export default Index;
