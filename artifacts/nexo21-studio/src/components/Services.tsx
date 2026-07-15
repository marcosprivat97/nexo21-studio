import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, Zap, Code2 } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Sites Profissionais',
    description: 'Websites institucionais e e-commerces desenvolvidos com as melhores tecnologias para destacar sua marca no mercado digital.'
  },
  {
    icon: Zap,
    title: 'Landing Pages',
    description: 'Páginas de alta conversão otimizadas para campanhas de tráfego pago, focadas em transformar visitantes em leads e clientes.'
  },
  {
    icon: Smartphone,
    title: 'Aplicativos Android',
    description: 'Desenvolvimento de apps nativos para Android, oferecendo experiências fluidas e funcionalidades exclusivas para seu negócio.'
  },
  {
    icon: Code2,
    title: 'Automações Empresariais',
    description: 'Sistemas inteligentes para otimizar processos, reduzir tarefas manuais e aumentar a produtividade da sua equipe.'
  }
];

export default function Services() {
  return (
    <section id="servicos" className="py-28 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #0d1635 50%, #0a1628 100%)' }}>
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-blue-400 text-sm font-semibold uppercase tracking-[0.2em] mb-4">O que fazemos</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Nossas Especialidades
          </h2>
          <p className="text-lg text-gray-400">
            Soluções completas e personalizadas para impulsionar a presença digital da sua empresa com tecnologia de ponta e design focado em resultados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-blue-500/50 hover:bg-white/10 transition-all duration-300 group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-blue-600/0 group-hover:from-blue-600/5 group-hover:to-blue-900/10 transition-all duration-500 rounded-2xl" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-blue-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
