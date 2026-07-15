import React, { useEffect, useRef } from 'react';
import { FileText } from 'lucide-react';
import { gsap } from 'gsap';
import WhatsAppIcon from './WhatsAppIcon';
import heroBg from '@assets/generated_images/hero-bg.jpg';

interface HeroProps {
  onOpenModal: () => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const text = headlineRef.current?.innerText || '';
      if (!headlineRef.current) return;

      headlineRef.current.innerHTML = '';
      const words = text.split(' ');
      words.forEach((word) => {
        const outer = document.createElement('span');
        outer.style.cssText = 'display:inline-block;overflow:hidden;margin-right:0.25em;padding-bottom:0.1em;vertical-align:bottom';
        const inner = document.createElement('span');
        inner.innerText = word;
        inner.style.display = 'inline-block';
        inner.className = 'hero-word';
        outer.appendChild(inner);
        headlineRef.current?.appendChild(outer);
      });

      gsap.fromTo(
        '.hero-word',
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.055, ease: 'power3.out', delay: 0.15 }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Nexo 21 Studio Workspace"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(5,10,25,0.75) 0%, rgba(5,10,25,0.60) 60%, rgba(5,10,25,0.88) 100%)' }} />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 pt-20 text-center">
        <div className="max-w-4xl mx-auto">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            Agência Digital Rio de Janeiro — Atendimento Nacional
          </div>

          {/* Headline — GSAP word-by-word */}
          <h1
            ref={headlineRef}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]"
          >
            Transformamos Ideias em Experiências Digitais
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Sites, landing pages, apps Android e automações que transformam visitantes em clientes. Mais de{' '}
            <strong className="text-white font-semibold">100 projetos</strong> entregues em todo o Brasil.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenModal}
              data-testid="button-hero-orcamento"
              className="w-full sm:w-auto inline-flex h-14 items-center justify-center gap-2.5 rounded-xl bg-primary px-8 text-base font-bold text-white shadow-xl shadow-blue-600/30 transition-all hover:bg-primary/90 hover:scale-105 hover:shadow-blue-500/50"
            >
              <FileText className="w-5 h-5" />
              Solicitar Orçamento Grátis
            </button>
            <a
              href="https://wa.me/5521999737492"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-hero-whatsapp"
              className="w-full sm:w-auto inline-flex h-14 items-center justify-center gap-2.5 rounded-xl bg-white/10 backdrop-blur-md px-8 text-base font-semibold text-white border border-white/25 transition-all hover:bg-white/20"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Falar no WhatsApp
            </a>
          </div>

        </div>
      </div>

      {/* Scroll indicator — hidden on mobile to avoid overlapping the WhatsApp FAB */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center">
        <span className="text-white/50 text-xs font-medium mb-2 uppercase tracking-widest">Role para baixo</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white/50 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
