import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

import gymThumb from '@assets/generated_images/portfolio-gym.jpg';
import beachThumb from '@assets/generated_images/portfolio-beach.jpg';
import tourThumb from '@assets/generated_images/portfolio-tour.jpg';
import cleanThumb from '@assets/generated_images/portfolio-cleaning.jpg';
import healthThumb from '@assets/generated_images/portfolio-health.jpg';
import dentalThumb from '@assets/generated_images/portfolio-dental.jpg';

const projects = [
  {
    title: 'Academia Focus',
    category: 'Academia / Fitness',
    description: 'Site institucional focado em conversão de matrículas com área para alunos.',
    url: 'https://academiafocus.vercel.app/',
    image: gymThumb
  },
  {
    title: 'Barraca Solemar',
    category: 'Praia / Eventos',
    description: 'Presença digital elegante para barraca de praia premium, com cardápio online.',
    url: 'https://barracasolemar99.vercel.app/',
    image: beachThumb
  },
  {
    title: 'Joel Rio Tour',
    category: 'Turismo',
    description: 'Plataforma de agendamento e vitrine de pacotes turísticos no Rio de Janeiro.',
    url: 'https://joelriotour.vercel.app/',
    image: tourThumb
  },
  {
    title: 'Always Clean',
    category: 'Limpeza Corporativa',
    description: 'Landing page de alta conversão para captação de clientes B2B e orçamentos.',
    url: 'https://alwaysclean.com.br/',
    image: cleanThumb
  },
  {
    title: 'Gynexpress',
    category: 'Saúde / App',
    description: 'Aplicativo mobile e sistema web para agendamento rápido de consultas e exames.',
    url: 'https://gynexpress.app.br/',
    image: healthThumb
  },
  {
    title: 'Odontologia Sebastiani',
    category: 'Clínica Odontológica',
    description: 'Site sofisticado focado em transmitir credibilidade e facilitar agendamentos.',
    url: 'https://odontologiasebastiani.vercel.app/',
    image: dentalThumb
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Trabalhos Recentes
            </h2>
            <p className="text-lg text-gray-600">
              Conheça alguns dos projetos que desenvolvemos para empresas que decidiram elevar o padrão de sua presença digital.
            </p>
          </div>
          <a
            href="https://wa.me/5521999737492"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            Quero um site como estes
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group block relative overflow-hidden rounded-2xl bg-gray-100 aspect-[4/3] cursor-pointer"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-primary font-medium text-sm mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                  {project.description}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
