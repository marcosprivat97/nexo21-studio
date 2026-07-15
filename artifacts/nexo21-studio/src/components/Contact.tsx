import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import WhatsAppIcon from './WhatsAppIcon';

export default function Contact() {
  return (
    <section id="contato" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* CTA Side */}
            <div className="p-10 md:p-14 bg-gray-900 text-white flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Pronto para transformar sua presença digital?
                </h2>
                <p className="text-gray-300 mb-10 text-lg">
                  Entre em contato agora mesmo e vamos conversar sobre as necessidades específicas do seu negócio.
                </p>
                
                <a
                  href="https://wa.me/5521999737492"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full h-16 items-center justify-center gap-3 rounded-xl bg-[#25D366] px-8 text-lg font-bold text-white shadow-lg transition-all hover:bg-[#20bd5a] hover:scale-[1.02]"
                >
                  <WhatsAppIcon className="w-6 h-6" />
                  Iniciar no WhatsApp
                </a>
              </div>
            </div>

            {/* Info Side */}
            <div className="p-10 md:p-14 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Informações de Contato</h3>
              
              <div className="space-y-8">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-6 h-6 text-[#25D366]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">WhatsApp</h4>
                    <a href="https://wa.me/5521999737492" target="_blank" rel="noopener noreferrer" className="text-lg font-medium text-gray-900 hover:text-primary transition-colors">
                      (21) 99973-7492
                    </a>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">E-mail</h4>
                    <a href="mailto:nexo21studio@gmail.com" className="text-lg font-medium text-gray-900 hover:text-primary transition-colors">
                      nexo21studio@gmail.com
                    </a>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Localização</h4>
                    <p className="text-lg font-medium text-gray-900">
                      Rio de Janeiro — Brasil
                    </p>
                    <p className="text-gray-500 text-sm mt-1">Atendimento Nacional</p>
                  </div>
                </motion.div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
