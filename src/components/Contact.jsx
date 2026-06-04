import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaInstagram, FaWhatsapp, FaFacebookF, FaTiktok, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const socials = [
  {
    name: 'Instagram',
    icon: <FaInstagram className="text-2xl" />,
    href: 'https://www.instagram.com/mudanya_surf_house',
    color: 'from-pink-500 to-purple-600',
    handle: '@mudanya_surf_house',
  },
  {
    name: 'WhatsApp',
    icon: <FaWhatsapp className="text-2xl" />,
    href: 'https://wa.me/905302083881',
    color: 'from-green-500 to-green-600',
    handle: 'Mesaj Gönder',
  }
];

const contactInfo = [
  { icon: <FaMapMarkerAlt />, label: 'Adres', value: 'Mudanya, Bursa / Türkiye' },
  { icon: <FaPhone />, label: 'Telefon', value: '+90 530 208 38 81' },
  { icon: <FaEnvelope />, label: 'E-posta', value: 'info@mudanya_surf_house.com' },
];

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-ocean-gradient overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-ocean-500/30 to-transparent" />
      <div className="absolute -top-20 right-0 w-80 h-80 rounded-full bg-ocean-400/5 blur-3xl" />
      <div className="absolute bottom-20 -left-20 w-64 h-64 rounded-full bg-sunset-400/5 blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-ocean-300 uppercase glass-light rounded-full mb-4">
            📞 İletişim
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Bize <span className="text-gradient">Ulaşın</span>
          </h2>
          <p className="text-ocean-200/70 max-w-xl mx-auto text-base sm:text-lg">
            Sorularınız, rezervasyonlarınız veya özel etkinlik talepleriniz için bize ulaşın!
          </p>
        </motion.div>

        {/* Contact info cards - centered */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid sm:grid-cols-3 gap-4 mb-12"
        >
          {contactInfo.map((info, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="glass-light rounded-xl p-5 flex flex-col items-center text-center gap-3 hover:bg-white/12 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-ocean-500/20 flex items-center justify-center text-ocean-300">
                {info.icon}
              </div>
              <div>
                <p className="text-ocean-400 text-xs font-medium">{info.label}</p>
                <p className="text-white text-sm font-medium">{info.value}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Social media - centered */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-center mb-10"
        >
          <h4 className="font-heading font-bold text-white text-lg mb-6">Sosyal Medya</h4>
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {socials.map((social, i) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="group glass-light rounded-xl p-4 flex flex-col items-center gap-2 hover:bg-white/12 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${social.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}>
                  {social.icon}
                </div>
                <div className="text-center">
                  <p className="text-white text-sm font-medium">{social.name}</p>
                  <p className="text-ocean-300/60 text-xs">{social.handle}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Quick WhatsApp CTA - centered */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex justify-center"
        >
          <a
            href="https://wa.me/905302083881"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-xl shadow-lg shadow-green-500/20 hover:-translate-y-0.5 transition-all duration-300 text-base"
          >
            <FaWhatsapp className="text-xl" />
            WhatsApp ile Hızlı İletişim
          </a>
        </motion.div>
      </div>
    </section>
  );
}
