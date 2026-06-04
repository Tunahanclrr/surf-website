import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppFloat() {
  return (
    <motion.a
      href="https://wa.me/905302083881"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.5, type: 'spring' }}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full flex items-center justify-center shadow-xl shadow-green-500/30 hover:scale-110 hover:shadow-green-500/50 transition-all duration-300 group"
      aria-label="WhatsApp ile İletişim"
    >
      <FaWhatsapp className="text-2xl" />
      {/* Ripple effect */}
      <span className="absolute inset-0 rounded-full border-2 border-green-400/40 animate-ripple" />

      {/* Tooltip */}
      <span className="absolute right-full mr-3 px-3 py-1.5 bg-ocean-900 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg pointer-events-none">
        Bize yazın! 💬
      </span>
    </motion.a>
  );
}
