import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Navbar from './Navbar';
import Footer from './Footer';

const COOKIE_CONSENT_KEY = 'kk-cookie-consent';

type ConsentStatus = 'accepted' | 'rejected' | null;

const CookieConsent: React.FC = () => {
  const { t } = useTranslation('translation');
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const stored = localStorage.getItem(COOKIE_CONSENT_KEY) as ConsentStatus;
    if (!stored) {
      // Small delay so it doesn't flash on initial load
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleConsent = (status: 'accepted' | 'rejected'): void => {
    localStorage.setItem(COOKIE_CONSENT_KEY, status);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4"
        >
          <div className="max-w-4xl mx-auto bg-[#1A1A1A] border border-white/10 rounded-xl px-5 py-4 flex flex-col sm:flex-row items-center gap-4 shadow-2xl shadow-black/40">
            <p className="text-white/70 text-sm flex-1 text-center sm:text-left">
              {t('cookies.message')}
            </p>
            <div className="flex items-center gap-3 flex-shrink-0">
              <motion.button
                onClick={() => handleConsent('rejected')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2 text-sm font-medium text-white/60 border border-white/20 rounded-lg hover:border-white/40 hover:text-white/80 transition-colors duration-200"
              >
                {t('cookies.reject')}
              </motion.button>
              <motion.button
                onClick={() => handleConsent('accepted')}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2 text-sm font-semibold bg-[#D4AF37] text-[#0A0A0A] rounded-lg hover:bg-[#D4AF37]/90 transition-colors duration-200"
              >
                {t('cookies.accept')}
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CookieConsent />
    </div>
  );
};

export default Layout;
