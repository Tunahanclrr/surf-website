import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const images = [
  { src: '/hero.png', alt: 'Mudanya koyunda gün batımı', caption: 'Altın Saat Turu' },
  { src: '/group-sup.png', alt: 'Grup SUP deneyimi', caption: 'Grup Macerası' },
  { src: '/cove.png', alt: 'Gizli koy keşfi', caption: 'Gizli Koylar' },
  { src: '/lesson.png', alt: 'SUP eğitimi', caption: 'Profesyonel Eğitim' },
  { src: '/hero.png', alt: 'Deniz manzarası', caption: 'Doğa ile Baş Başa' },
  { src: '/group-sup.png', alt: 'Deniz keyfi', caption: 'Eğlence Zamanı' },
];

export default function Gallery() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (index) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  const goPrev = () => setLightbox((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const goNext = () => setLightbox((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-ocean-gradient overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-ocean-500/30 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-ocean-300 uppercase glass-light rounded-full mb-4">
            📸 Galeri
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Anları <span className="text-gradient">Yakala</span>
          </h2>
          <p className="text-ocean-200/70 max-w-2xl mx-auto text-base sm:text-lg">
            Deneyimlerimizden kareler. Bir sonraki karede siz olun!
          </p>
        </motion.div>

        {/* Masonry-like Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
              className={`relative group cursor-pointer rounded-xl overflow-hidden ${i === 0 ? 'md:row-span-2 md:col-span-1' : ''
                } ${i === 3 ? 'md:col-span-2' : ''}`}
              onClick={() => openLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${i === 0 ? 'h-64 sm:h-full' : i === 3 ? 'h-48 sm:h-64' : 'h-48 sm:h-56'
                  }`}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/80 via-ocean-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-4">
                <div>
                  <p className="text-white font-heading font-bold text-sm sm:text-base">{img.caption}</p>
                  <p className="text-ocean-300 text-xs">Büyütmek için tıklayın</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-center mt-10"
        >
          <a
            href="https://www.instagram.com/mudanya_surf_house"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 glass-light text-ocean-200 hover:text-white rounded-full font-medium text-sm hover:bg-white/12 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
            Daha Fazlası İçin @mudanya_surf_house
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-ocean-950/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button onClick={closeLightbox} className="absolute top-6 right-6 text-white/70 hover:text-white text-3xl z-50 transition-colors">
              <FiX />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 sm:left-8 text-white/50 hover:text-white text-4xl z-50 transition-colors"
            >
              <FiChevronLeft />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 sm:right-8 text-white/50 hover:text-white text-4xl z-50 transition-colors"
            >
              <FiChevronRight />
            </button>

            <motion.img
              key={lightbox}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
              <p className="text-white font-heading font-bold">{images[lightbox].caption}</p>
              <p className="text-ocean-400 text-sm">{lightbox + 1} / {images.length}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
