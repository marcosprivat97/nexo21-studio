import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import StatsStrip from '@/components/StatsStrip';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import WhyUs from '@/components/WhyUs';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    // Set proper meta tags
    document.title = "Nexo 21 Studio | Agência de Desenvolvimento Web";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Agência de desenvolvimento web, landing pages, aplicativos Android e automações empresariais no Rio de Janeiro.");
    } else {
      const meta = document.createElement('meta');
      meta.name = "description";
      meta.content = "Agência de desenvolvimento web, landing pages, aplicativos Android e automações empresariais no Rio de Janeiro.";
      document.head.appendChild(meta);
    }

    // Refresh ScrollTrigger after a slight delay to ensure fonts/images load
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1000);

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <StatsStrip />
        <Services />
        <Portfolio />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
