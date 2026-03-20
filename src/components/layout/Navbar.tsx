import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface NavItem {
  labelKey: string;
  path: string;
}

const navItems: NavItem[] = [
  { labelKey: 'nav.home', path: '/' },
  { labelKey: 'nav.about', path: '/about' },
  { labelKey: 'nav.universo', path: '/universo' },
  { labelKey: 'nav.music', path: '/music' },
  { labelKey: 'nav.content', path: '/content' },
  { labelKey: 'nav.contact', path: '/contact' },
];

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation('translation');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const toggleLanguage = (): void => {
    const newLang = i18n.language === 'pt' ? 'en' : 'pt';
    i18n.changeLanguage(newLang);
  };

  const closeMobileMenu = (): void => {
    setIsOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0A0A0A]/90 backdrop-blur-xl shadow-lg shadow-black/20'
            : 'bg-[#0A0A0A]/40 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <NavLink to="/" className="flex-shrink-0" onClick={closeMobileMenu}>
              <motion.span
                className="text-2xl sm:text-3xl font-bold tracking-wider"
                style={{
                  background: 'linear-gradient(135deg, #D4AF37, #F7E7CE, #D4AF37)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                KK
              </motion.span>
            </NavLink>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `relative px-3 xl:px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                      isActive
                        ? 'text-[#D4AF37]'
                        : 'text-white/80 hover:text-[#D4AF37]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {t(item.labelKey)}
                      {isActive && (
                        <motion.div
                          layoutId="navbar-underline"
                          className="absolute bottom-0 left-3 right-3 xl:left-4 xl:right-4 h-0.5 bg-[#D4AF37] rounded-full"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Right side: Language toggle + Hamburger */}
            <div className="flex items-center gap-3">
              {/* Language Toggle */}
              <motion.button
                onClick={toggleLanguage}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-1.5 text-xs font-semibold tracking-wider border border-[#D4AF37]/50 rounded-full text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors duration-200"
                aria-label={t('nav.language')}
              >
                {i18n.language === 'pt' ? 'EN' : 'PT'}
              </motion.button>

              {/* Hamburger Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
              >
                <motion.span
                  animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className="block w-6 h-0.5 bg-[#D4AF37] origin-center"
                />
                <motion.span
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="block w-6 h-0.5 bg-[#D4AF37]"
                />
                <motion.span
                  animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  className="block w-6 h-0.5 bg-[#D4AF37] origin-center"
                />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-xl lg:hidden flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-6">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `text-2xl font-light tracking-widest transition-colors duration-200 ${
                        isActive ? 'text-[#D4AF37]' : 'text-white/80 hover:text-[#D4AF37]'
                      }`
                    }
                  >
                    {t(item.labelKey)}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            {/* Mobile KK watermark */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.05 }}
              className="absolute bottom-16 text-[8rem] font-bold text-[#D4AF37] select-none pointer-events-none"
            >
              KK
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
