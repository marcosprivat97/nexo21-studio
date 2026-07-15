import React from 'react';
import { Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center md:items-start text-center md:text-left">
          
          <div className="flex flex-col items-center md:items-start">
            <img src="/logo_nexo_21_transparent.png" alt="Nexo 21 Studio Logo" className="h-14 w-auto mb-4" />
            <p className="text-sm max-w-xs">
              Transformando ideias em experiências digitais de alto impacto. Design premium e performance para o seu negócio.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#servicos" className="hover:text-primary transition-colors">Serviços</a></li>
              <li><a href="#portfolio" className="hover:text-primary transition-colors">Portfólio</a></li>
              <li><a href="#sobre" className="hover:text-primary transition-colors">Por que Nexo 21</a></li>
              <li><a href="#contato" className="hover:text-primary transition-colors">Contato</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold mb-4">Contato</h4>
            <ul className="space-y-2 text-sm">
              <li>Rio de Janeiro - Brasil</li>
              <li><a href="mailto:nexo21studio@gmail.com" className="hover:text-primary transition-colors">nexo21studio@gmail.com</a></li>
              <li><a href="https://wa.me/5521999737492" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">(21) 99973-7492</a></li>
              <li>
                <a 
                  href="https://instagram.com/nexo21studio" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Instagram className="w-4 h-4" />
                  @nexo21studio
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>Nexo 21 Studio © {currentYear}. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">Desenvolvido por <span className="text-primary font-medium">Dev Marcos Fernandes</span></p>
        </div>
      </div>
    </footer>
  );
}