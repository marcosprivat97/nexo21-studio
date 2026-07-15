import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import StatsStrip from '@/components/StatsStrip';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import WhyUs from '@/components/WhyUs';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ContactModal from '@/components/ContactModal';
import SEO from '@/components/SEO';
import WebVitals from '@/components/WebVitals';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1000);

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <>
      <SEO
        title="Nexo 21 Studio | Agência de Desenvolvimento Web — Rio de Janeiro"
        description="Agência de desenvolvimento web no Rio de Janeiro. Sites profissionais, landing pages de alta conversão, apps Android e automações empresariais. 100+ projetos entregues. Atendimento em todo o Brasil."
        url="/"
      />
      <WebVitals />
      <div className="relative min-h-screen bg-background">
        <Navbar onOpenModal={() => setModalOpen(true)} />
        <main>
          <Hero onOpenModal={() => setModalOpen(true)} />
          <StatsStrip />
          <Services />
          <Portfolio />
          <WhyUs />
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
        <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      </div>
    </>
  );
}
