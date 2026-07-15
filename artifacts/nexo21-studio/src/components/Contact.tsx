import React, { useState } from 'react';
import { Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import WhatsAppIcon from './WhatsAppIcon';

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Olá, Marcos! Meu nome é *${name}*, meu contato é *${phone}*. Gostaria de solicitar um orçamento:\n\n${message}`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/5521999737492?text=${encoded}`, '_blank');
  };

  return (
    <section id="contato" className="py-28 bg-[#0a0f1e] relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto backdrop-blur-md bg-white/[0.03] rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* CTA & Contact Info Side */}
            <div className="p-10 md:p-14 bg-black/30 text-white flex flex-col justify-between relative overflow-hidden border-b md:border-b-0 md:border-r border-white/10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
              
              <div className="relative z-10 space-y-8">
                <div>
                  <span className="inline-block text-blue-400 text-xs font-semibold uppercase tracking-[0.2em] mb-4">Contato</span>
                  <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
                    Vamos criar algo incrível juntos
                  </h2>
                  <p className="text-gray-400 text-base leading-relaxed">
                    Entre em contato hoje mesmo para tirar suas dúvidas, solicitar um orçamento ou planejar seu próximo projeto.
                  </p>
                </div>
                
                <div className="space-y-6">
                  {/* WhatsApp */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3.5"
                  >
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                      <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.1em]">WhatsApp</h4>
                      <a href="https://wa.me/5521999737492" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-white hover:text-blue-400 transition-colors">
                        (21) 99973-7492
                      </a>
                    </div>
                  </motion.div>

                  {/* E-mail */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="flex items-center gap-3.5"
                  >
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                      <Mail className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.1em]">E-mail</h4>
                      <a href="mailto:nexo21studio@gmail.com" className="text-sm font-medium text-white hover:text-blue-400 transition-colors">
                        nexo21studio@gmail.com
                      </a>
                    </div>
                  </motion.div>

                  {/* Localização */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center gap-3.5"
                  >
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                      <MapPin className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.1em]">Localização</h4>
                      <p className="text-sm font-medium text-white">Rio de Janeiro - Atendimento Nacional</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="p-10 md:p-14 flex flex-col justify-center bg-white/[0.01]">
              <h3 className="text-xl font-bold text-white mb-6">Mande uma mensagem</h3>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400">Seu nome</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: João Silva"
                    className="w-full h-12 px-4 rounded-xl border border-white/10 bg-white/5 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400">WhatsApp / Telefone</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ex: (21) 99999-9999"
                    className="w-full h-12 px-4 rounded-xl border border-white/10 bg-white/5 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-400">Mensagem</label>
                  <textarea
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Conte o que você precisa no seu projeto..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full h-13 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-700/20 transition-all hover:scale-[1.02] active:scale-[0.98] py-3.5 cursor-pointer"
                >
                  <WhatsAppIcon className="w-5 h-5 text-white shrink-0" />
                  Enviar Solicitação via WhatsApp
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}