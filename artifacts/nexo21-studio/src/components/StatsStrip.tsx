import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 100, suffix: '+', label: 'Sites Entregues' },
  { value: 30, suffix: '+', label: 'Automações e Apps' },
  { value: 5, suffix: '+', label: 'Anos de Experiência' },
  { value: 100, suffix: '%', label: 'Atendimento Nacional' },
];

export default function StatsStrip() {
  const stripRef = useRef<HTMLDivElement>(null);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      countersRef.current.forEach((counter, i) => {
        if (!counter) return;
        
        const targetValue = stats[i].value;
        
        gsap.to(counter, {
          innerHTML: targetValue,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: stripRef.current,
            start: "top 80%",
            once: true,
          },
          snap: { innerHTML: 1 },
          onUpdate: function() {
            // Add suffix back during animation
            counter.innerHTML = Math.round(Number(counter.innerHTML)) + stats[i].suffix;
          },
        });
      });
      
      // Fade in labels
      gsap.fromTo(
        '.stat-label',
        { opacity: 0, y: 10 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          stagger: 0.1,
          scrollTrigger: {
            trigger: stripRef.current,
            start: "top 80%",
            once: true,
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stripRef} className="relative z-20" style={{ background: 'linear-gradient(90deg, #0a0f1e 0%, #0f1c3f 50%, #0a0f1e 100%)' }}>
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <span 
                ref={el => countersRef.current[index] = el}
                className="text-4xl md:text-6xl font-extrabold mb-2 tracking-tight"
                style={{ background: 'linear-gradient(135deg, #60a5fa, #1a66ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              >
                0{stat.suffix}
              </span>
              <span className="stat-label text-xs md:text-sm font-semibold text-gray-400 uppercase tracking-widest">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
