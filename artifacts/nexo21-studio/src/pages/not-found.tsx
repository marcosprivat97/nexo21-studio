import React from 'react';
import { Link } from 'wouter';
import { AlertCircle } from 'lucide-react';
import SEO from '@/components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Página não encontrada | Nexo 21 Studio"
        description="A página que você procura não existe. Volte para a página inicial da Nexo 21 Studio - Agência de Desenvolvimento Web no Rio de Janeiro."
        url="/404"
        noindex={true}
      />
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center p-8 bg-white/5 rounded-lg border border-white/10 max-w-md w-full mx-4">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Página não encontrada</h1>
          <p className="text-gray-400 mb-6">A página que você está procurando não existe ou foi movida.</p>
          <Link href="/" className="inline-flex items-center justify-center px-4 py-2 border border-transparent font-medium rounded-md text-white bg-blue-600 hover:bg-blue-500 transition-colors">
            Voltar para Home
          </Link>
        </div>
      </div>
    </>
  );
}
