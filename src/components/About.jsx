import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GiPaddles, GiWaveSurfer } from 'react-icons/gi';
import { MdSurfing } from 'react-icons/md';
import { FaShieldAlt } from 'react-icons/fa';

const stats = [
  { value: '500+', label: 'Mutlu Katılımcı' },
  { value: '3+', label: 'Yıllık Deneyim' },
  { value: '10+', label: 'Farklı Rota' },
  { value: '%100', label: 'Güvenlik' },
];

const activities = [
  {
    icon: <GiPaddles className="text-3xl" />,
    title: 'Kano',
    desc: 'Mudanya\'nın sakin koylarında kano ile huzurlu bir keşif deneyimi.',
  },
  {
    icon: <MdSurfing className="text-3xl" />,
    title: 'Kürek Sörfü (SUP)',
    desc: 'Profesyonel eğitmenler eşliğinde stand-up paddle boarding.',
  },
  {
    icon: <GiWaveSurfer className="text-3xl" />,
    title: 'Minifoil',
    desc: 'Adrenalin sevenler için su üstünde uçma deneyimi.',
  },
  {
    icon: <FaShieldAlt className="text-3xl" />,
    title: 'Güvenli Etkinlik',
    desc: 'Federasyona bağlı lisanslı eğitmenler ve tam donanımlı ekipman.',
  },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-ocean-gradient overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-20 -left-32 w-64 h-64 rounded-full bg-ocean-500/5 blur-3xl" />
      <div className="absolute bottom-10 -right-20 w-72 h-72 rounded-full bg-sunset-400/5 blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-ocean-300 uppercase glass-light rounded-full mb-4">
            Bizi Tanıyın
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Denizle <span className="text-gradient">Buluşun</span>
          </h2>
          <p className="text-ocean-200/70 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Mudanya Surf House, Bursa Mudanya'nın büyüleyici kıyılarında profesyonel su sporları deneyimleri sunan bir yaşam alanıdır. Doğayla iç içe, güvenli ve eğlenceli bir maceraya hazır mısınız?
          </p>
        </motion.div>

        {/* Two column: Image + Text */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-ocean-950/50">
              <img
                src="/group-sup.png"
                alt="Grup SUP deneyimi"
                className="w-full h-72 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-5 -right-3 sm:-right-5 glass rounded-xl px-5 py-3 shadow-xl"
            >
              <span className="text-2xl">🏄‍♂️</span>
              <p className="text-white font-bold text-sm">Federasyon Onaylı</p>
              <p className="text-ocean-300 text-xs">Lisanslı Eğitmenler</p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-5">
              Mudanya'nın En Güzel Koylarını
              <span className="text-gradient-ocean"> Keşfedin</span>
            </h3>
            <p className="text-ocean-200/70 leading-relaxed mb-6">
              Profesyonel ekibimiz eşliğinde, Marmara Denizi'nin turkuaz sularında unutulmaz anlar yaşayın. Başlangıç seviyesinden ileri seviyeye kadar herkes için uygun programlarımızla, doğanın kalbinde kendinizi yeniden keşfedin.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                '✅ Tüm ekipmanlar tarafımızca sağlanmaktadır',
                '🌊 Deniz ve hava şartları önceliğimizdir',
                '👨‍🏫 Federasyona bağlı lisanslı eğitmen ve tur eşliğinde güvenlik',
                '🛡️ Kontrollü grup düzeniyle güvenli gerçekleştirme',
                '🎯 Daha önce hiç yapmamış olsanız bile başlangıç seviyesine uygundur',
                '🗺️ Keşifler, sosyal grup deneyimi ve güvenli gezi',
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-start gap-3 text-ocean-100/80"
                >
                  <span className="mt-0.5 text-lg flex-shrink-0">{item.split(' ')[0]}</span>
                  <span className="text-sm sm:text-base">{item.substring(item.indexOf(' ') + 1)}</span>
                </motion.li>
              ))}
            </ul>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-ocean-500 to-ocean-400 text-white font-semibold rounded-full shadow-lg shadow-ocean-500/25 hover:shadow-ocean-400/40 hover:-translate-y-0.5 transition-all duration-300 text-sm"
            >
              Deneyimleri İncele
              <span className="text-lg">→</span>
            </a>
          </motion.div>
        </div>

        {/* Activity Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {activities.map((activity, i) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              className="group glass-light rounded-2xl p-5 sm:p-6 hover:bg-white/12 transition-all duration-500 cursor-default"
            >
              <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-gradient-to-br from-ocean-500/20 to-ocean-400/10 flex items-center justify-center text-ocean-300 mb-3 sm:mb-4 group-hover:scale-110 group-hover:text-ocean-200 transition-all duration-300">
                {activity.icon}
              </div>
              <h4 className="font-heading font-bold text-white text-base sm:text-lg mb-2">{activity.title}</h4>
              <p className="text-ocean-200/60 text-xs sm:text-sm leading-relaxed">{activity.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-gradient font-heading font-bold text-2xl sm:text-3xl md:text-4xl mb-1">{stat.value}</p>
              <p className="text-ocean-300/70 text-xs sm:text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
