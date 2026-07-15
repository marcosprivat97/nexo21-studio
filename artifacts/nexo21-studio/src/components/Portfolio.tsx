import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Academia Focus',
    category: 'Academia / Fitness',
    description: 'Site institucional focado em conversão de matrículas com área para alunos.',
    url: 'https://academiafocus.vercel.app/',
    image: '/portfolio_academiafocus.png'
  },
  {
    title: 'Always Clean',
    category: 'Limpeza Corporativa',
    description: 'Landing page de alta conversão para captação de clientes B2B e orçamentos.',
    url: 'https://alwaysclean.com.br/',
    image: '/portfolio_alwaysclean.png'
  },
  {
    title: 'Odontologia Sebastiani',
    category: 'Clínica Odontológica',
    description: 'Site sofisticado focado em transmitir credibilidade e facilitar agendamentos.',
    url: 'https://odontologiasebastiani.vercel.app/',
    image: '/portfolio_sebastiani.png'
  },
  {
    title: 'GYNexpress',
    category: 'Saúde / Aplicativo',
    description: 'Aplicativo e sistema web para agendamento rápido de consultas e exames ginecológicos.',
    url: 'https://gynexpress.app.br/',
    image: '/portfolio_gynexpress.png'
  },
  {
    title: 'Barraca Solemar',
    category: 'Praia / Eventos',
    description: 'Presença digital elegante para barraca de praia premium, com cardápio online.',
    url: 'https://barracasolemar99.vercel.app/',
    image: '/portfolio_barracasolemar.png'
  },
  {
    title: 'Joel Rio Tour',
    category: 'Turismo',
    description: 'Plataforma de agendamento e vitrine de pacotes turísticos no Rio de Janeiro.',
    url: 'https://joelriotour.vercel.app/',
    image: '/portfolio_joelriotour.png'
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-28 bg-white border-y border-gray-100 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="inline-block text-blue-600 text-sm font-semibold uppercase tracking-[0.2em] mb-4">Portfólio</span>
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
            className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700 transition-colors group"
          >
            Quero um site como estes
            <ExternalLink className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group block relative overflow-hidden rounded-2xl bg-white border border-gray-150 hover:border-blue-500/35 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden relative bg-gray-50">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6 flex-grow flex flex-col justify-between bg-white border-t border-gray-100/60">
                <div>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[9px] font-bold bg-blue-50 text-blue-600 border border-blue-100/40 mb-3.5 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-extrabold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2">
                    {project.description}
                  </p>
                </div>
                
                {/* Premium link indicator */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span className="flex items-center gap-1.5">
                    Acessar website
                    <ExternalLink className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </span>
                  <span className="text-gray-400 group-hover:text-blue-600 transform group-hover:translate-x-1 transition-all duration-300">
                    →
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}