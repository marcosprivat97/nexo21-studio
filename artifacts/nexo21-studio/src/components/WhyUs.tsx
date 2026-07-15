import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ShieldCheck, Layout, TrendingUp } from 'lucide-react';

const reasons = [
  {
    icon: Clock,
    title: 'Entrega Rápida e Pontual',
    description: 'Processos otimizados que garantem a entrega do seu projeto dentro do prazo, sem abrir mão da qualidade e atenção aos detalhes.'
  },
  {
    icon: Layout,
    title: 'Design Responsivo Premium',
    description: 'Interfaces que se adaptam perfeitamente a qualquer dispositivo, proporcionando uma experiência impecável no celular, tablet ou desktop.'
  },
  {
    icon: TrendingUp,
    title: 'Foco em Conversão (SEO)',
    description: 'Arquitetura de código e design estratégico pensados para rankear no Google e converter mais visitantes em clientes.'
  },
  {
    icon: ShieldCheck,
    title: 'Suporte Dedicado',
    description: 'Não abandonamos você após a entrega. Oferecemos suporte contínuo para garantir que sua plataforma continue operando com excelência.'
  }
];

export default function WhyUs() {
  return (
    <section id="sobre" className="py-24 bg-gray-900 text-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Por que escolher a <span className="text-primary">Nexo 21 Studio</span>?
            </h2>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Não construímos apenas sites; construímos ferramentas de negócios. Com raízes no Rio de Janeiro e atendimento a todo o Brasil, unimos criatividade carioca com precisão técnica de nível global.
            </p>
            
            <a
              href="https://wa.me/5521999737492"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-md bg-white text-gray-900 px-8 text-base font-bold shadow-lg transition-all hover:bg-gray-100 hover:scale-105"
            >
              Falar com um Especialista
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 p-6 rounded-xl hover:bg-gray-800 transition-colors"
              >
                <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mb-4 border border-gray-700">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{reason.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
