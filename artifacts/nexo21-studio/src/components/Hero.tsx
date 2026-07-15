import React, { useEffect, useRef } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { gsap } from 'gsap';
import heroBg from '@assets/generated_images/hero-bg.jpg';

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split text logic manually for a simple stagger since we don't have SplitText plugin
      const text = headlineRef.current?.innerText || '';
      if (headlineRef.current) {
        headlineRef.current.innerHTML = '';
        const words = text.split(' ');
        words.forEach((word) => {
          const wordSpan = document.createElement('span');
          wordSpan.style.display = 'inline-block';
          wordSpan.style.overflow = 'hidden';
          wordSpan.style.marginRight = '0.25em';
          wordSpan.style.paddingBottom = '0.1em'; // Prevent descender cutoff
          
          const innerSpan = document.createElement('span');
          innerSpan.innerText = word;
          innerSpan.style.display = 'inline-block';
          innerSpan.className = 'hero-word';
          
          wordSpan.appendChild(innerSpan);
          headlineRef.current?.appendChild(wordSpan);
        });

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(
          '.hero-word',
          { y: 100, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.05, delay: 0.2 }
        )
        .fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          buttonsRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        );
      }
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
        <div className="absolute inset-0 bg-gray-900/70" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 pt-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 
            ref={headlineRef}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight"
          >
            Transformamos Ideias em Experiências Digitais
          </h1>
          
          <p 
            ref={subtitleRef}
            className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed opacity-0"
          >
            A Nexo 21 Studio cria sites, landing pages, aplicativos Android e automações empresariais de alta conversão. Design premium, performance impecável.
          </p>
          
          <div 
            ref={buttonsRef}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0"
          >
            <a
              href="https://wa.me/5521999737492"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex h-14 items-center justify-center gap-2 rounded-md bg-primary px-8 text-base font-semibold text-white shadow-lg transition-all hover:bg-primary/90 hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              Solicitar Orçamento
            </a>
            <a
              href="#portfolio"
              className="w-full sm:w-auto inline-flex h-14 items-center justify-center gap-2 rounded-md bg-white/10 backdrop-blur-md px-8 text-base font-semibold text-white shadow-sm border border-white/20 transition-all hover:bg-white/20"
            >
              Ver Portfólio
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center animate-bounce">
        <span className="text-white/60 text-sm font-medium mb-2">Role para baixo</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/60 to-transparent" />
      </div>
    </section>
  );
}
