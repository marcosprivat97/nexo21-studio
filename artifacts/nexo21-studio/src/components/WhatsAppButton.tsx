import React from 'react';
import { motion } from 'framer-motion';
import WhatsAppIcon from './WhatsAppIcon';

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/5521999737492"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200, damping: 20 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-500/30 hover:bg-[#20bd5a] transition-all hover:scale-110 active:scale-95 group"
      aria-label="Contato pelo WhatsApp"
    >
      <WhatsAppIcon className="w-7 h-7" />

      {/* Tooltip on hover */}
      <span className="absolute right-full mr-4 bg-gray-900 text-white text-sm py-2 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
        Falar com Marcos Fernandes
        <span className="absolute top-1/2 -right-1 -translate-y-1/2 border-4 border-transparent border-l-gray-900" />
      </span>
    </motion.a>
  );
}
