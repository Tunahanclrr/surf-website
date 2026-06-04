import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';

const navLinks = [
  { name: 'Ana Sayfa', href: '#hero' },
  { name: 'Hakkımızda', href: '#about' },
  { name: 'Deneyimler', href: '#experience' },
  { name: 'Galeri', href: '#gallery' },
  { name: 'Hava Durumu', href: '#weather' },
  { name: 'İletişim', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled
        ? 'glass shadow-lg shadow-ocean-950/30 py-2'
        : 'bg-transparent py-4'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <img
            src="/logo.jpg"
            alt="Mudanya Surf House Logo"
            className="h-12 w-12 rounded-full object-cover ring-2 ring-ocean-400/40 group-hover:ring-ocean-300 transition-all duration-300"
          />
          <div className="hidden sm:block">
            <span className="text-white font-heading font-bold text-lg leading-none tracking-wide group-hover:text-ocean-300 transition-colors">
              MUDANYA
            </span>
            <span className="block text-ocean-400 text-xs font-heading tracking-[0.25em] font-medium">
              SURF HOUSE
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-ocean-100/80 hover:text-white transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-ocean-400 to-sunset-400 group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Social + CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="https://www.instagram.com/mudanya_surf_house"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ocean-300 hover:text-white transition-colors duration-300 text-lg"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
          href="https://wa.me/905302083881"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ocean-300 hover:text-white transition-colors duration-300 text-lg"
            aria-label="WhatsApp"
          >
            <FaWhatsapp />
          </a>
          <a
            href="#contact"
            className="ml-2 px-5 py-2 text-sm font-semibold rounded-full bg-gradient-to-r from-ocean-500 to-ocean-400 text-white hover:from-ocean-400 hover:to-ocean-300 transition-all duration-300 shadow-lg shadow-ocean-500/25 hover:shadow-ocean-400/40 hover:-translate-y-0.5"
          >
            Rezervasyon
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white text-2xl p-2 hover:text-ocean-300 transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden glass"
          >
            <ul className="flex flex-col items-center gap-2 py-6">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-6 py-2.5 text-base font-medium text-ocean-100 hover:text-white hover:bg-ocean-800/40 rounded-lg transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
              <li className="pt-3 flex gap-5">
                <a href="https://www.instagram.com/mudanya_surf_house" target="_blank" rel="noopener noreferrer" className="text-ocean-300 hover:text-white text-xl transition-colors"><FaInstagram /></a>
                <a href="https://wa.me/905302083881" target="_blank" rel="noopener noreferrer" className="text-ocean-300 hover:text-white text-xl transition-colors"><FaWhatsapp /></a>
              </li>
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="px-8 py-2.5 text-sm font-semibold rounded-full bg-gradient-to-r from-ocean-500 to-ocean-400 text-white shadow-lg"
                >
                  Rezervasyon
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
