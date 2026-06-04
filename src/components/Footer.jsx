import { FaInstagram, FaWhatsapp, FaFacebookF, FaTiktok, FaYoutube, FaHeart } from 'react-icons/fa';

const quickLinks = [
  { name: 'Ana Sayfa', href: '#hero' },
  { name: 'Hakkımızda', href: '#about' },
  { name: 'Deneyimler', href: '#experience' },
  { name: 'Galeri', href: '#gallery' },
  { name: 'Hava Durumu', href: '#weather' },
  { name: 'İletişim', href: '#contact' },
];

const socialLinks = [
  { icon: <FaInstagram />, href: 'https://www.instagram.com/mudanya_surf_house', label: 'Instagram' },
  { icon: <FaWhatsapp />, href: 'https://wa.me/905302083881', label: 'WhatsApp' },
];

export default function Footer() {
  return (
    <footer className="relative bg-ocean-950 border-t border-ocean-800/30">
      {/* Wave top */}
      <div className="absolute -top-12 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-12" viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path
            d="M0,30 C200,60 400,0 600,30 C800,60 1000,0 1200,30 L1200,60 L0,60 Z"
            className="fill-ocean-950"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 mb-12">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-3 mb-4">
              <img src="/logo.jpg" alt="Mudanya Surf House" className="w-12 h-12 rounded-full object-cover ring-2 ring-ocean-600/30" />
              <div>
                <span className="text-white font-heading font-bold text-lg block leading-none">MUDANYA</span>
                <span className="text-ocean-400 text-xs tracking-[0.25em] font-heading font-medium">SURF HOUSE</span>
              </div>
            </div>
            <p className="text-ocean-300/50 text-sm leading-relaxed">
              Mudanya'nın eşsiz koylarında profesyonel SUP, kano ve minifoil deneyimleri. Doğa ile buluşun, maceraya atılın!
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h4 className="font-heading font-bold text-white text-base mb-4">Hızlı Erişim</h4>
            <ul className="space-y-2 flex flex-col items-center sm:items-start">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-ocean-300/50 hover:text-ocean-200 text-sm transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-ocean-500/40" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Social */}
          <div className="text-center sm:text-left">
            <h4 className="font-heading font-bold text-white text-base mb-4">İletişim</h4>
            <div className="space-y-2 text-sm text-ocean-300/50 mb-5">
              <p>📍 Mudanya, Bursa / Türkiye</p>
              <p>📞 +90 555 123 45 67</p>
              <p>✉️ info@mudanyasurfhouse.com</p>
            </div>
            <div className="flex gap-3 justify-center sm:justify-start">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-ocean-800/40 flex items-center justify-center text-ocean-400 hover:bg-ocean-500/30 hover:text-white transition-all duration-300 text-sm"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-ocean-800/30 pt-6 flex flex-col items-center sm:flex-row sm:items-center sm:justify-between gap-3 text-center sm:text-left">
          <p className="text-ocean-400/40 text-xs">
            © {new Date().getFullYear()} Mudanya Surf House. Tüm hakları saklıdır.
          </p>
          <p className="text-ocean-400/40 text-xs flex items-center justify-center gap-1">
            <FaHeart className="text-coral-400/60 text-[10px]" /> ile Mudanya'da yapıldı
          </p>
        </div>
      </div>
    </footer>
  );
}
