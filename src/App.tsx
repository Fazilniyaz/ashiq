import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { WhoWeServeSection } from './components/WhoWeServeSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { CallModal } from './components/CallModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ServiceItem, ClientType } from './types';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [preselectedQuoteService, setPreselectedQuoteService] = useState<string | undefined>(undefined);

  const handleOpenQuote = (initialService?: string) => {
    setPreselectedQuoteService(initialService);
    setQuoteModalOpen(true);
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f5fbf1] text-[#171d17] flex flex-col selection:bg-[#4ade80]/30 selection:text-[#006b2e]">
      {/* Top Fixed Navigation */}
      <Navbar
        onCallClick={() => setCallModalOpen(true)}
        onQuoteClick={() => handleOpenQuote()}
      />

      {/* Main Content Sections */}
      <main className="flex-grow pt-[72px]">
        {/* 1. Hero Section */}
        <Hero
          onQuoteClick={() => handleOpenQuote()}
          onServicesClick={() => handleScrollToSection('services')}
        />

        {/* 2. Core Services */}
        <ServicesSection
          onSelectService={(srv) => setSelectedService(srv)}
          onQuickQuote={(srvName) => handleOpenQuote(srvName)}
        />

        {/* 3. Who We Serve */}
        <WhoWeServeSection
          onSelectClientType={(client: ClientType) => {
            // Optional callback when exploring clients
          }}
        />

        {/* 4. Why Choose Total FMC */}
        <WhyChooseUsSection />

        {/* 5. Our Process */}
        <ProcessSection />

        {/* 6. Contact & Free Consultation */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onQuickNav={handleScrollToSection} />

      {/* Interactive Modals */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialService={preselectedQuoteService}
      />

      <CallModal
        isOpen={callModalOpen}
        onClose={() => setCallModalOpen(false)}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSelectQuote={(srvTitle) => handleOpenQuote(srvTitle)}
      />
    </div>
  );
}
