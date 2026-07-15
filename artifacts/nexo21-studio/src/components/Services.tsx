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
    <section id="servicos" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Nossas Especialidades
          </h2>
          <p className="text-lg text-gray-600">
            Soluções completas e personalizadas para impulsionar a presença digital da sua empresa com tecnologia de ponta e design focado em resultados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
