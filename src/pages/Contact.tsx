import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useInView } from 'react-intersection-observer';
import {
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaFacebook,
  FaSpotify,
  FaApple,
  FaGlobeAmericas,
} from 'react-icons/fa';
import { FaXTwitter, FaThreads } from 'react-icons/fa6';
import Accordion from '../components/ui/Accordion';
import type { AccordionItem } from '../components/ui/Accordion';

/* ─── zod schema ─── */
const contactSchema = z.object({
  name: z.string().min(1, 'required'),
  email: z.string().min(1, 'required').email('invalidEmail'),
  company: z.string().optional(),
  inquiryType: z.string().min(1, 'required'),
  message: z.string().min(1, 'required'),
  budget: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

/* ─── types ─── */
interface SocialCard {
  icon: React.ReactNode;
  label: string;
  href: string;
  color: string;
}

/* ─── data ─── */
const socialCards: SocialCard[] = [
  { icon: <FaInstagram size={24} />, label: 'Instagram', href: 'https://instagram.com/', color: '#E4405F' },
  { icon: <FaTiktok size={24} />, label: 'TikTok', href: 'https://tiktok.com/', color: '#00F2EA' },
  { icon: <FaYoutube size={24} />, label: 'YouTube', href: 'https://youtube.com/', color: '#FF0000' },
  { icon: <FaFacebook size={24} />, label: 'Facebook', href: 'https://facebook.com/', color: '#1877F2' },
  { icon: <FaXTwitter size={24} />, label: 'X / Twitter', href: 'https://x.com/', color: '#FFFFFF' },
  { icon: <FaThreads size={24} />, label: 'Threads', href: 'https://threads.net/', color: '#FFFFFF' },
  { icon: <FaSpotify size={24} />, label: 'Spotify', href: 'https://open.spotify.com/artist/3SOkvlcTtvZX8i6jo0f4kP', color: '#1DB954' },
  { icon: <FaApple size={24} />, label: 'Apple Music', href: 'https://music.apple.com/us/artist/karen-kardasha/1545799593', color: '#FC3C44' },
];

/* ─── animation helpers ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ─── component ─── */
const Contact: React.FC = () => {
  const { t } = useTranslation('translation');
  const [submitted, setSubmitted] = useState(false);

  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [formRef, formInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [faqRef, faqInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (_data: ContactFormData): Promise<void> => {
    // Simulate network request
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  const inquiryTypes = [
    { value: 'brand', labelKey: 'contact.form.inquiryTypes.brand' },
    { value: 'event', labelKey: 'contact.form.inquiryTypes.event' },
    { value: 'press', labelKey: 'contact.form.inquiryTypes.press' },
    { value: 'music', labelKey: 'contact.form.inquiryTypes.music' },
    { value: 'other', labelKey: 'contact.form.inquiryTypes.other' },
  ];

  const budgetRanges = [
    { value: 'under1k', labelKey: 'contactPage.budgetRanges.under1k' },
    { value: '1k-5k', labelKey: 'contactPage.budgetRanges.1k5k' },
    { value: '5k-10k', labelKey: 'contactPage.budgetRanges.5k10k' },
    { value: '10k+', labelKey: 'contactPage.budgetRanges.10kPlus' },
  ];

  const faqItems: AccordionItem[] = [
    { question: t('contactPage.faq.q1'), answer: t('contactPage.faq.a1') },
    { question: t('contactPage.faq.q2'), answer: t('contactPage.faq.a2') },
    { question: t('contactPage.faq.q3'), answer: t('contactPage.faq.a3') },
    { question: t('contactPage.faq.q4'), answer: t('contactPage.faq.a4') },
  ];

  const inputClasses =
    'w-full px-4 py-3 bg-[#1A1A1A] border border-white/10 rounded-xl text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37]/50 transition-colors duration-200';

  const errorMessage = (field: keyof ContactFormData): React.ReactNode => {
    const err = errors[field];
    if (!err) return null;
    const msgKey =
      err.message === 'invalidEmail'
        ? 'contact.form.invalidEmail'
        : 'contact.form.required';
    return (
      <p className="text-[#FF1493] text-xs mt-1">{t(msgKey)}</p>
    );
  };

  return (
    <div className="min-h-screen">
      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#D4AF37]/5 via-transparent to-transparent pointer-events-none" />
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          initial="hidden"
          animate={heroInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          <motion.h1
            variants={fadeUp}
            className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              background: 'linear-gradient(135deg, #D4AF37 0%, #F7E7CE 50%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {t('contactPage.hero.title')}
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-4 text-white/60 text-lg sm:text-xl max-w-xl mx-auto">
            {t('contactPage.hero.subtitle')}
          </motion.p>
        </motion.div>
      </section>

      {/* ── Two-column: Form + Socials ── */}
      <section ref={formRef} className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={formInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16"
          >
            {/* Left: Contact Form */}
            <motion.div variants={fadeUp}>
              <h2
                className="text-2xl sm:text-3xl font-bold text-white mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t('contactPage.formSection.title')}
              </h2>
              <p className="text-white/50 text-sm mb-8">
                {t('contact.businessOnly')}
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-white/70 text-sm font-medium mb-1.5">
                    {t('contact.form.name')} <span className="text-[#FF1493]">*</span>
                  </label>
                  <input
                    {...register('name')}
                    placeholder={t('contact.form.namePlaceholder')}
                    className={inputClasses}
                  />
                  {errorMessage('name')}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-white/70 text-sm font-medium mb-1.5">
                    {t('contact.form.email')} <span className="text-[#FF1493]">*</span>
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder={t('contact.form.emailPlaceholder')}
                    className={inputClasses}
                  />
                  {errorMessage('email')}
                </div>

                {/* Company */}
                <div>
                  <label className="block text-white/70 text-sm font-medium mb-1.5">
                    {t('contact.form.company')}
                  </label>
                  <input
                    {...register('company')}
                    placeholder={t('contact.form.companyPlaceholder')}
                    className={inputClasses}
                  />
                </div>

                {/* Inquiry Type */}
                <div>
                  <label className="block text-white/70 text-sm font-medium mb-1.5">
                    {t('contact.form.inquiryType')} <span className="text-[#FF1493]">*</span>
                  </label>
                  <select {...register('inquiryType')} className={inputClasses} defaultValue="">
                    <option value="" disabled>
                      {t('contact.form.inquiryTypePlaceholder')}
                    </option>
                    {inquiryTypes.map((type) => (
                      <option key={type.value} value={type.value} className="bg-[#1A1A1A]">
                        {t(type.labelKey)}
                      </option>
                    ))}
                  </select>
                  {errorMessage('inquiryType')}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-white/70 text-sm font-medium mb-1.5">
                    {t('contact.form.message')} <span className="text-[#FF1493]">*</span>
                  </label>
                  <textarea
                    {...register('message')}
                    rows={5}
                    placeholder={t('contact.form.messagePlaceholder')}
                    className={`${inputClasses} resize-none`}
                  />
                  {errorMessage('message')}
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-white/70 text-sm font-medium mb-1.5">
                    {t('contact.form.budget')}
                  </label>
                  <select {...register('budget')} className={inputClasses} defaultValue="">
                    <option value="" disabled>
                      {t('contact.form.budgetPlaceholder')}
                    </option>
                    {budgetRanges.map((range) => (
                      <option key={range.value} value={range.value} className="bg-[#1A1A1A]">
                        {t(range.labelKey)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  className="w-full py-3.5 bg-[#D4AF37] text-[#0A0A0A] font-semibold rounded-xl hover:bg-[#C9A430] transition-colors duration-200 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? t('contact.form.sending') : t('contact.form.submit')}
                </motion.button>

                {/* Success message */}
                {submitted && (
                  <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-green-400 text-sm text-center"
                  >
                    {t('contact.form.success')}
                  </motion.p>
                )}

                <p className="text-white/30 text-xs text-center">
                  {t('contact.responseTime')}
                </p>
              </form>
            </motion.div>

            {/* Right: Social Links + Info */}
            <motion.div variants={fadeUp} className="space-y-10">
              <div>
                <h2
                  className="text-2xl sm:text-3xl font-bold text-white mb-6"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {t('contactPage.socialSection.title')}
                </h2>

                <div className="grid grid-cols-2 gap-3">
                  {socialCards.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -4, borderColor: 'rgba(212,175,55,0.3)' }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-3 bg-[#242424] border border-white/5 rounded-xl px-4 py-3.5 group transition-colors duration-200"
                    >
                      <span
                        className="text-white/50 group-hover:text-current transition-colors duration-200"
                        style={{ color: undefined }}
                      >
                        <span className="group-hover:hidden">{social.icon}</span>
                        <span className="hidden group-hover:inline" style={{ color: social.color }}>
                          {social.icon}
                        </span>
                      </span>
                      <span className="text-white/70 text-sm font-medium group-hover:text-white transition-colors duration-200">
                        {social.label}
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-white/5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                    <FaGlobeAmericas size={18} className="text-[#D4AF37]" />
                  </div>
                  <h3 className="text-white font-semibold">{t('contactPage.location.title')}</h3>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">
                  {t('contactPage.location.description')}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section ref={faqRef} className="py-16 sm:py-24 bg-[#0A0A0A]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={faqInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl font-bold text-center mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                background: 'linear-gradient(135deg, #D4AF37, #F7E7CE)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {t('contactPage.faqSection.title')}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/50 text-center mb-10 max-w-lg mx-auto">
              {t('contactPage.faqSection.subtitle')}
            </motion.p>

            <motion.div variants={fadeUp}>
              <Accordion items={faqItems} />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
