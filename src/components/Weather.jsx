import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaSun, FaCloudSun, FaWind, FaWater, FaExclamationTriangle, FaCalendarAlt } from 'react-icons/fa';
import { WiThermometer, WiHumidity } from 'react-icons/wi';

const weatherTips = [
  {
    icon: <FaSun className="text-2xl" />,
    title: 'Güneşli Günler',
    desc: 'SUP için ideal koşullar! Güneş kremi ve şapka unutmayın.',
    color: 'from-sunset-400/20 to-sunset-500/10',
    iconColor: 'text-sunset-400',
  },
  {
    icon: <FaCloudSun className="text-2xl" />,
    title: 'Parçalı Bulutlu',
    desc: 'Yine harika bir gün! Hafif esintide daha keyifli bir deneyim.',
    color: 'from-ocean-400/20 to-ocean-500/10',
    iconColor: 'text-ocean-300',
  },
  {
    icon: <FaWind className="text-2xl" />,
    title: 'Rüzgarlı Günler',
    desc: 'Session saatleri veya rotalar değişebilir. Güvenlik önceliğimizdir.',
    color: 'from-ocean-300/20 to-ocean-400/10',
    iconColor: 'text-ocean-200',
  },
  {
    icon: <FaWater className="text-2xl" />,
    title: 'Deniz Durumu',
    desc: 'Dalga yüksekliği ve akıntı durumuna göre etkinlik planlanır.',
    color: 'from-ocean-500/20 to-ocean-600/10',
    iconColor: 'text-ocean-400',
  },
];

export default function Weather() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="weather" className="relative py-24 sm:py-32 bg-deep-ocean overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-ocean-500/30 to-transparent" />
      <div className="absolute top-1/2 -left-32 w-72 h-72 rounded-full bg-sunset-400/5 blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-sunset-400 uppercase glass-light rounded-full mb-4">
            🌤️ Hava Koşulları
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Doğa <span className="text-gradient">Koşulları</span>
          </h2>
          <p className="text-ocean-200/70 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Deniz ve hava şartlarına bağlı olarak session saatlerinde veya tarihlerinde değişiklik yapılabilir.
          </p>
        </motion.div>

        {/* Weather cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {weatherTips.map((tip, i) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
              className="group glass-light rounded-2xl p-6 hover:bg-white/12 transition-all duration-500 cursor-default"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tip.color} flex items-center justify-center ${tip.iconColor} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {tip.icon}
              </div>
              <h4 className="font-heading font-bold text-white text-lg mb-2">{tip.title}</h4>
              <p className="text-ocean-200/60 text-sm leading-relaxed">{tip.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Important notice */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="glass rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-sunset-400/20 flex items-center justify-center flex-shrink-0">
              <FaExclamationTriangle className="text-sunset-400 text-xl" />
            </div>
            <div className="flex-1">
              <h4 className="text-white font-heading font-bold text-lg mb-2">Önemli Bilgilendirme</h4>
              <p className="text-ocean-200/70 text-sm leading-relaxed mb-3">
                Deniz ve hava şartlarına bağlı olarak session saatlerinde veya tarihlerinde değişiklik yapılabilir.
                Bu gibi durumlarda katılım hakkınız, <strong className="text-ocean-200">size uygun farklı bir tarih için yeniden planlanır.</strong> Hiçbir hakkınız kaybolmaz.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="flex items-center gap-2 text-xs text-ocean-300">
                  <FaCalendarAlt className="text-ocean-400" />
                  Esnek tarih değişikliği
                </span>
                <span className="flex items-center gap-2 text-xs text-ocean-300">
                  <WiThermometer className="text-ocean-400 text-lg" />
                  Hava durumu takibi
                </span>
                <span className="flex items-center gap-2 text-xs text-ocean-300">
                  <WiHumidity className="text-ocean-400 text-lg" />
                  Deniz durumu analizi
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Ideal conditions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-10 grid sm:grid-cols-3 gap-5"
        >
          {[
            { label: 'İdeal Hava Sıcaklığı', value: '20-30°C', icon: '🌡️' },
            { label: 'İdeal Rüzgar Hızı', value: '0-15 km/s', icon: '💨' },
            { label: 'Sezon Dönemi', value: 'Mayıs - Ekim', icon: '📅' },
          ].map((item, i) => (
            <div key={i} className="glass-light rounded-xl p-5 text-center hover:bg-white/12 transition-all duration-300">
              <span className="text-2xl mb-2 block">{item.icon}</span>
              <p className="text-white font-heading font-bold text-lg">{item.value}</p>
              <p className="text-ocean-300/60 text-xs mt-1">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
