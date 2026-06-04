import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCheckCircle, FaClock, FaUsers, FaMapMarkerAlt } from 'react-icons/fa';
import { MdSurfing } from 'react-icons/md';

const experiences = [
    {
        title: 'SUP Başlangıç Eğitimi',
        duration: '2 Saat',
        groupSize: '4-8 Kişi',
        location: 'Mudanya Koyları',
        image: '/lesson.png',
        features: [
            'Temel kürek teknikleri',
            'Denge ve duruş eğitimi',
            'Güvenlik brifingi',
            'Ekipman kullanımı',
        ],
        price: 'İletişime Geçin',
        popular: true,
        highlight: 'Başlangıç seviyesine uygundur, daha önce hiç yapmamış olsanız bile.',
    },
    {
        title: 'Koy Keşif Turu',
        duration: '3-4 Saat',
        groupSize: '4-10 Kişi',
        location: 'Gizli Koylar',
        image: '/cove.png',
        features: [
            'Doğal koyları keşfetme',
            'Mola ve yüzme araları',
            'Fotoğraf çekim noktaları',
            'Eğitmen eşliğinde rota',
        ],
        price: 'İletişime Geçin',
        popular: false,
        highlight: 'Keşifler, güvenli gezi deneyimi.',
    },
    {
        title: 'Grup SUP Deneyimi',
        duration: '2-3 Saat',
        groupSize: '6-15 Kişi',
        location: 'Mudanya Sahil',
        image: '/group-sup.png',
        features: [
            'Takım çalışması aktiviteleri',
            'Sosyal ve eğlenceli ortam',
            'Profesyonel rehberlik',
            'Doğum günü & etkinlikler',
        ],
        price: 'İletişime Geçin',
        popular: false,
        highlight: 'Sosyal grup deneyimi ve profesyonel rehberlik.',
    },
];

export default function Experience() {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

    return (
        <section id="experience" className="relative py-24 sm:py-32 bg-deep-ocean overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-ocean-500/30 to-transparent" />
            <div className="absolute -top-40 right-0 w-96 h-96 rounded-full bg-ocean-400/5 blur-3xl" />

            <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-sunset-400 uppercase glass-light rounded-full mb-4">
                        🌊 Deneyim İçeriği
                    </span>
                    <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
                        Unutulmaz <span className="text-gradient">Deneyimler</span>
                    </h2>
                    <p className="text-ocean-200/70 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed mb-6">
                        Her seviyeye uygun, güvenli ve profesyonel su sporları programlarımızla Mudanya'nın büyüsünü keşfedin.
                    </p>
                    
                    {/* Key Info Badges */}
                    <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
                        <div className="glass-light px-4 py-2 rounded-lg text-center">
                            <p className="text-xs text-ocean-300 font-semibold">✅ Tüm Ekipmanlar Tarafımızca Sağlanmaktadır</p>
                        </div>
                        <div className="glass-light px-4 py-2 rounded-lg text-center">
                            <p className="text-xs text-ocean-300 font-semibold">🌊 Deniz & Hava Şartları Önceliğimizdir</p>
                        </div>
                        <div className="glass-light px-4 py-2 rounded-lg text-center">
                            <p className="text-xs text-ocean-300 font-semibold">👨‍🏫 Federasyona Bağlı Lisanslı Eğitmen</p>
                        </div>
                    </div>
                </motion.div>

                {/* Experience Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 mb-14">
                    {experiences.map((exp, i) => (
                        <motion.div
                            key={exp.title}
                            initial={{ opacity: 0, y: 50 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
                            className="group relative glass-light rounded-2xl overflow-hidden hover:bg-white/12 transition-all duration-500 h-full flex flex-col"
                        >
                            {exp.popular && (
                                <div className="absolute top-4 right-4 z-10 px-3 py-1 text-xs font-bold bg-gradient-to-r from-sunset-400 to-coral-400 text-white rounded-full shadow-lg">
                                    ⭐ Popüler
                                </div>
                            )}

                            {/* Image */}
                            <div className="relative h-52 overflow-hidden">
                                <img
                                    src={exp.image}
                                    alt={exp.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-ocean-950/80 via-ocean-950/20 to-transparent" />
                                <div className="absolute bottom-4 left-4">
                                    <h3 className="font-heading font-bold text-xl text-white">{exp.title}</h3>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-5 sm:p-6 flex flex-col flex-grow">
                                {/* Meta info */}
                                <div className="flex flex-wrap gap-2 sm:gap-3 mb-4 text-xs">
                                    <span className="flex items-center gap-1 text-ocean-300">
                                        <FaClock className="text-ocean-400 text-xs" /> {exp.duration}
                                    </span>
                                    <span className="flex items-center gap-1 text-ocean-300">
                                        <FaUsers className="text-ocean-400 text-xs" /> {exp.groupSize}
                                    </span>
                                    <span className="flex items-center gap-1 text-ocean-300">
                                        <FaMapMarkerAlt className="text-ocean-400 text-xs" /> {exp.location}
                                    </span>
                                </div>

                                {/* Highlight */}
                                {exp.highlight && (
                                    <div className="mb-3 p-2 sm:p-3 bg-ocean-400/10 rounded-lg border border-ocean-400/30">
                                        <p className="text-xs sm:text-sm text-ocean-200 italic">{exp.highlight}</p>
                                    </div>
                                )}

                                {/* Features */}
                                <ul className="space-y-2 mb-5 flex-grow">
                                    {exp.features.map((feature, j) => (
                                        <li key={j} className="flex items-start gap-2 text-xs sm:text-sm text-ocean-100/70">
                                            <FaCheckCircle className="text-ocean-400 flex-shrink-0 text-[10px] sm:text-xs mt-0.5" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA */}
                                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-ocean-500/20">
                                    <span className="text-ocean-300 font-heading font-bold text-base sm:text-lg">{exp.price}</span>
                                    <a
                                        href="#contact"
                                        className="w-full sm:w-auto px-4 py-2 text-xs sm:text-sm font-semibold rounded-full bg-gradient-to-r from-ocean-500 to-ocean-400 text-white hover:from-ocean-400 hover:to-ocean-300 shadow-lg shadow-ocean-500/20 hover:-translate-y-0.5 transition-all duration-300 text-center"
                                    >
                                        Detay Al
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Info banner */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.8 }}
                    className="mt-14 space-y-4"
                >
                    {/* Banner 1 - Starting Point */}
                    <div className="glass rounded-2xl p-6 sm:p-8">
                        <div className="flex flex-col sm:flex-row gap-4 items-start">
                            <div className="w-12 h-12 rounded-xl bg-ocean-400/20 flex items-center justify-center flex-shrink-0">
                                <span className="text-2xl">⛵</span>
                            </div>
                            <div className="flex-1">
                                <h4 className="text-white font-heading font-bold text-lg mb-1">Başlangıç Noktamız</h4>
                                <p className="text-ocean-200/70 text-sm sm:text-base">
                                    Tüm SUP seanslarımız <span className="text-ocean-300 font-semibold">Mudanya Yat Limanı Yelken Kulübü</span>'nden başlamaktadır. Modern tesislerimizde hazırlandıktan sonra güvenli bir şekilde denize açılıyoruz.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Banner 2 - Safety & Group */}
                    <div className="glass rounded-2xl p-6 sm:p-8">
                        <div className="flex flex-col sm:flex-row gap-4 items-start">
                            <div className="w-12 h-12 rounded-xl bg-sunset-400/20 flex items-center justify-center flex-shrink-0">
                                <span className="text-2xl">🛡️</span>
                            </div>
                            <div className="flex-1">
                                <h4 className="text-white font-heading font-bold text-lg mb-1">Kontrollü Grup Denizciği</h4>
                                <p className="text-ocean-200/70 text-sm sm:text-base">
                                    Federasyona bağlı eğitmen ve tur eşliğinde güvenlik ekipmanlarıyla kontrollü grup düzeniyle gerçekleşmektedir. Tüm katılımcılarınızın güvenliği bizim en büyük önceliğimizdir.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Banner 3 - Special Events */}
                    <div className="glass rounded-2xl p-6 sm:p-8">
                        <div className="flex flex-col sm:flex-row gap-4 items-start">
                            <div className="w-12 h-12 rounded-xl bg-coral-400/20 flex items-center justify-center flex-shrink-0">
                                <MdSurfing className="text-coral-400 text-2xl" />
                            </div>
                            <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <h4 className="text-white font-heading font-bold text-lg mb-1">Özel Etkinlik mi Planlamak İstiyorsunuz?</h4>
                                    <p className="text-ocean-200/70 text-sm sm:text-base">
                                        Doğum günleri, kurumsal etkinlikler ve özel gruplar için kişiye özel SUP deneyimleri düzenliyoruz.
                                    </p>
                                </div>
                                <a
                                    href="#contact"
                                    className="flex-shrink-0 px-6 py-2.5 text-sm font-semibold rounded-full bg-gradient-to-r from-sunset-400 to-coral-400 text-white hover:-translate-y-0.5 shadow-lg transition-all duration-300 whitespace-nowrap"
                                >
                                    İletişime Geç
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
