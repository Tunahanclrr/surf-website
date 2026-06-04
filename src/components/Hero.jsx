import { motion } from 'framer-motion';
import { FaPlay } from 'react-icons/fa';
import { HiChevronDown } from 'react-icons/hi';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero.png"
          alt="Mudanya koylarında SUP deneyimi"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/70 via-ocean-950/40 to-ocean-950/90" />
      </div>

      {/* Animated wave overlay at bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-[200%] h-20 sm:h-28" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,60 C150,100 350,0 500,60 C650,120 850,20 1000,60 C1150,100 1200,60 1200,60 L1200,120 L0,120 Z"
            className="fill-ocean-950 animate-wave opacity-60"
          />
        </svg>
        <svg className="absolute bottom-0 left-0 block w-[200%] h-16 sm:h-24" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,80 C200,40 400,100 600,60 C800,20 1000,80 1200,60 L1200,120 L0,120 Z"
            className="fill-ocean-950 animate-wave-slow opacity-80"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-6"
        >
          <img
            src="/logo.jpg"
            alt="Mudanya Surf House"
            className="w-28 h-28 sm:w-36 sm:h-36 mx-auto rounded-full object-cover ring-4 ring-ocean-400/30 shadow-2xl shadow-ocean-500/30"
          />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-heading font-bold text-4xl sm:text-5xl md:text-7xl text-white mb-3 tracking-tight"
        >
          MUDANYA{' '}
          <span className="text-gradient">SURF HOUSE</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-ocean-200/90 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-4 font-body leading-relaxed"
        >
          Mudanya'nın eşsiz koylarında profesyonel SUP deneyimi.
          <br className="hidden sm:block" />
          Kano · Kürek Sörfü · Minifoil
        </motion.p>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {['Federasyon Onaylı', 'Başlangıç Seviye', 'Grup Turları'].map((tag) => (
            <span
              key={tag}
              className="glass-light text-ocean-200 text-xs sm:text-sm px-4 py-1.5 rounded-full font-medium"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto group relative px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-ocean-500 to-ocean-400 text-white font-semibold rounded-full shadow-xl shadow-ocean-500/30 hover:shadow-ocean-400/50 hover:-translate-y-1 transition-all duration-300 text-base text-center"
          >
            <span className="relative z-10">🏄 Hemen Rezervasyon Yap</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-ocean-400 to-sunset-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10" />
          </a>
          <a
            href="#experience"
            className="w-full sm:w-auto group flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 glass-light text-white font-medium rounded-full hover:bg-white/15 transition-all duration-300 text-base"
          >
            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-ocean-400/30 group-hover:bg-ocean-400/50 transition-colors">
              <FaPlay className="text-xs text-ocean-200 ml-0.5" />
            </span>
            Deneyimi Keşfet
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-ocean-300/60 hover:text-ocean-200 transition-colors"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <HiChevronDown className="text-3xl" />
        </motion.div>
      </motion.a>
    </section>
  );
}
