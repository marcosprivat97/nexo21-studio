import React from 'react';
import { FileText, ArrowDown, MapPin, Star } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

interface HeroProps {
  onOpenModal: () => void;
}

const services = ['Sites Profissionais', 'Landing Pages', 'Apps Android', 'Automações'];

const stats = [
  { value: '100+', label: 'Projetos entregues' },
  { value: '5 anos', label: 'No mercado' },
  { value: '98%', label: 'Clientes satisfeitos' },
];

export default function Hero({ onOpenModal }: HeroProps) {

  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center scale-105"
        >
          <source src="/video_hero_nexo.webm" type="video/webm" />
          <img
            src="/hero-bg.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center scale-105"
          />
        </video>
        {/* Near-solid dark overlay so text is always legible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(110deg, rgba(3,7,20,0.97) 0%, rgba(3,7,20,0.92) 55%, rgba(3,7,20,0.78) 100%)',
          }}
        />
        {/* Blue atmospheric glow - bottom left */}
        <div
          className="absolute bottom-0 left-0 w-[600px] h-[500px] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 20% 100%, rgba(30,100,255,0.20) 0%, transparent 70%)',
          }}
        />
        {/* Subtle top-right accent */}
        <div
          className="absolute top-0 right-0 w-[400px] h-[400px] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 80% 0%, rgba(30,100,255,0.10) 0%, transparent 65%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-5 md:px-10 pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="max-w-3xl">

          {/* Service tags */}
          <div className="flex flex-wrap gap-2 mb-7">
            {services.map((s) => (
              <span
                key={s}
                className="hero-tag inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-blue-500/40 bg-blue-500/10 text-blue-300 backdrop-blur-sm"
              >
                {s}
              </span>
            ))}
          </div>

          {/* Location pill */}
          <div className="hero-location inline-flex items-center gap-1.5 text-gray-400 text-sm mb-6">
            <MapPin className="w-3.5 h-3.5 text-blue-400" />
            <span>Rio de Janeiro - Atendimento Nacional</span>
          </div>

          {/* Main headline */}
          <h1 className="font-extrabold tracking-tight leading-[1.05] mb-6">
            <span className="hero-line-1 block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white">
              Criamos Sites
            </span>
            <span className="hero-line-2 block text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
              {/* "que Vendem" highlighted in electric blue */}
              <span
                style={{
                  background: 'linear-gradient(90deg, #3b82f6 0%, #1a66ff 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                que Vendem.
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="hero-sub text-base md:text-lg text-gray-300 leading-relaxed mb-6 max-w-xl">
            A agência digital do Rio de Janeiro que transforma a presença online do seu negócio em uma{' '}
            <strong className="text-white font-semibold">máquina de atrair clientes</strong> - com design premium e performance impecável.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-x-7 gap-y-2 mb-7">
            {stats.map((s) => (
              <div key={s.label} className="hero-stat flex items-center gap-2">
                <Star className="w-3.5 h-3.5 text-blue-400 fill-blue-400 shrink-0" />
                <span className="text-white font-bold text-sm">{s.value}</span>
                <span className="text-gray-400 text-sm">{s.label}</span>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="w-16 h-px bg-blue-500/50 mb-7" />

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onOpenModal}
              className="hero-cta group inline-flex h-13 items-center justify-center gap-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-700/30 transition-all hover:scale-[1.03] hover:shadow-blue-500/40"
            >
              <FileText className="w-4.5 h-4.5" />
              Solicitar Orçamento Grátis
            </button>
            <a
              href="https://wa.me/5521999737492"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta inline-flex h-13 items-center justify-center gap-2.5 rounded-xl border border-white/20 bg-white/8 backdrop-blur-sm hover:bg-white/15 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/35"
            >
              <WhatsAppIcon className="w-4.5 h-4.5" />
              Falar com Marcos Fernandes
            </a>
            <a
              href="#portfolio"
              className="hero-cta inline-flex h-13 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              Ver Portfólio
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>

      {/* Scroll indicator - desktop only */}
      <div className="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-center gap-2">
        <span
          className="text-gray-500 text-[10px] font-semibold uppercase tracking-[0.2em]"
          style={{ writingMode: 'vertical-rl' }}
        >
          Role para baixo
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-blue-500/60 to-transparent" />
      </div>
    </section>
  );
}