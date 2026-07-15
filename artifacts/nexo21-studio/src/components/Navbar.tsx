import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'wouter';

interface NavbarProps {
  onOpenModal: () => void;
}

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Serviços', href: '#servicos' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Por que Nexo 21', href: '#sobre' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0f1e]/80 border-b border-white/10 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center group">
            <img 
              src="/logo_nexo_21_transparent.png" 
              alt="Nexo 21 Studio Logo" 
              className="h-14 md:h-16 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
 
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-medium transition-colors text-white/80 hover:text-blue-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <button
              onClick={onOpenModal}
              className="inline-flex h-10 items-center justify-center rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-blue-500 hover:scale-105"
            >
              Solicitar Orçamento
            </button>
          </nav>
 
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>
 
      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#0a0f1e] border-t border-white/10 shadow-lg md:hidden pb-4">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-6 py-4 text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-6 pt-4">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenModal(); }}
              className="flex w-full h-12 items-center justify-center rounded-xl bg-primary px-8 text-base font-semibold text-white shadow-sm hover:bg-primary/90"
            >
              Solicitar Orçamento
            </button>
          </div>
        </div>
      )}
    </header>
  );
}