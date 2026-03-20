import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaFacebook,
  FaSpotify,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FaChevronUp } from 'react-icons/fa';

interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
}

const socialLinks: SocialLink[] = [
  { icon: <FaInstagram size={20} />, href: 'https://instagram.com/', label: 'Instagram' },
  { icon: <FaTiktok size={20} />, href: 'https://tiktok.com/', label: 'TikTok' },
  { icon: <FaYoutube size={20} />, href: 'https://youtube.com/', label: 'YouTube' },
  { icon: <FaFacebook size={20} />, href: 'https://facebook.com/', label: 'Facebook' },
  { icon: <FaXTwitter size={20} />, href: 'https://x.com/', label: 'X (Twitter)' },
  { icon: <FaSpotify size={20} />, href: 'https://spotify.com/', label: 'Spotify' },
];

interface QuickLink {
  labelKey: string;
  path: string;
}

const quickLinks: QuickLink[] = [
  { labelKey: 'nav.home', path: '/' },
  { labelKey: 'nav.about', path: '/about' },
  { labelKey: 'nav.universo', path: '/universo' },
  { labelKey: 'nav.music', path: '/music' },
  { labelKey: 'nav.content', path: '/content' },
  { labelKey: 'nav.contact', path: '/contact' },
];

const Footer: React.FC = () => {
  const { t } = useTranslation('translation');
  const [email, setEmail] = useState<string>('');
  const [subscribed, setSubscribed] = useState<boolean>(false);

  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="relative bg-[#0A0A0A] border-t border-white/5">
      {/* Back to Top Button */}
      <div className="absolute -top-5 left-1/2 -translate-x-1/2">
        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="w-10 h-10 rounded-full bg-[#D4AF37] text-[#0A0A0A] flex items-center justify-center shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 transition-shadow duration-300"
          aria-label={t('footer.backToTop')}
        >
          <FaChevronUp size={14} />
        </motion.button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <motion.span
              className="text-3xl font-bold tracking-wider inline-block mb-4"
              style={{
                background: 'linear-gradient(135deg, #D4AF37, #F7E7CE, #D4AF37)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              KK
            </motion.span>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              {t('footer.brandDescription')}
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-[#D4AF37] font-semibold text-sm tracking-widest uppercase mb-4">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors duration-200"
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media Column */}
          <div>
            <h3 className="text-[#D4AF37] font-semibold text-sm tracking-widest uppercase mb-4">
              {t('footer.socialMedia')}
            </h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-colors duration-200"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3 className="text-[#D4AF37] font-semibold text-sm tracking-widest uppercase mb-4">
              {t('footer.newsletter')}
            </h3>
            <p className="text-white/50 text-sm mb-4">
              {t('footer.newsletterDescription')}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('footer.emailPlaceholder')}
                required
                className="w-full px-4 py-2.5 bg-[#1A1A1A] border border-white/10 rounded-lg text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37]/50 transition-colors duration-200"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-4 py-2.5 bg-[#D4AF37] text-[#0A0A0A] font-semibold text-sm rounded-lg hover:bg-[#D4AF37]/90 transition-colors duration-200"
              >
                {t('footer.subscribe')}
              </motion.button>
              {subscribed && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-400 text-xs"
                >
                  {t('footer.subscribeSuccess')}
                </motion.p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs text-center sm:text-left">
            &copy; 2026 Universo Kardasha. {t('footer.allRightsReserved')}
          </p>
          <p className="text-white/30 text-xs italic text-center sm:text-right">
            {t('footer.tagline')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
