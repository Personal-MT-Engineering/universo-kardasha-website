import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaInstagram, FaMusic, FaFilm, FaStar } from 'react-icons/fa';
import { FaQuoteLeft } from 'react-icons/fa';

interface TimelineEntry {
  year: string;
  titleKey: string;
  descriptionKey: string;
  icon: React.ReactNode;
}

const timelineEntries: TimelineEntry[] = [
  {
    year: '1988',
    titleKey: 'aboutPage.timeline.birth.title',
    descriptionKey: 'aboutPage.timeline.birth.description',
    icon: <FaStar className="text-[#D4AF37]" />,
  },
  {
    year: '2017',
    titleKey: 'aboutPage.timeline.la.title',
    descriptionKey: 'aboutPage.timeline.la.description',
    icon: <FaFilm className="text-[#FF1493]" />,
  },
  {
    year: '2017-18',
    titleKey: 'aboutPage.timeline.acting.title',
    descriptionKey: 'aboutPage.timeline.acting.description',
    icon: <FaFilm className="text-[#B76E79]" />,
  },
  {
    year: '2019',
    titleKey: 'aboutPage.timeline.album.title',
    descriptionKey: 'aboutPage.timeline.album.description',
    icon: <FaMusic className="text-[#D4AF37]" />,
  },
  {
    year: '2020',
    titleKey: 'aboutPage.timeline.karen.title',
    descriptionKey: 'aboutPage.timeline.karen.description',
    icon: <FaInstagram className="text-[#FF1493]" />,
  },
  {
    year: '2021-22',
    titleKey: 'aboutPage.timeline.viral.title',
    descriptionKey: 'aboutPage.timeline.viral.description',
    icon: <FaStar className="text-[#D4AF37]" />,
  },
  {
    year: '2023+',
    titleKey: 'aboutPage.timeline.music.title',
    descriptionKey: 'aboutPage.timeline.music.description',
    icon: <FaMusic className="text-[#FF1493]" />,
  },
  {
    year: '2024+',
    titleKey: 'aboutPage.timeline.brand.title',
    descriptionKey: 'aboutPage.timeline.brand.description',
    icon: <FaStar className="text-[#B76E79]" />,
  },
];

function TimelineItem({
  entry,
  index,
}: {
  entry: TimelineEntry;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative flex items-center w-full mb-8 last:mb-0">
      {/* Desktop layout */}
      <div className="hidden md:flex w-full items-center">
        {/* Left content */}
        <div className={`w-5/12 ${isLeft ? 'text-right pr-8' : ''}`}>
          {isLeft && (
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="text-[#D4AF37] font-bold text-lg font-[Playfair_Display,serif]">
                {entry.year}
              </span>
              <h3 className="text-white text-xl font-semibold mt-1 font-[Playfair_Display,serif]">
                {entry.titleKey}
              </h3>
              <p className="text-white/60 text-sm mt-2 leading-relaxed">
                {entry.descriptionKey}
              </p>
            </motion.div>
          )}
        </div>

        {/* Center dot */}
        <div className="w-2/12 flex justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.2, type: 'spring' }}
            className="w-12 h-12 rounded-full bg-[#1A1A1A] border-2 border-[#D4AF37]/50 flex items-center justify-center z-10"
          >
            {entry.icon}
          </motion.div>
        </div>

        {/* Right content */}
        <div className={`w-5/12 ${!isLeft ? 'pl-8' : ''}`}>
          {!isLeft && (
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="text-[#D4AF37] font-bold text-lg font-[Playfair_Display,serif]">
                {entry.year}
              </span>
              <h3 className="text-white text-xl font-semibold mt-1 font-[Playfair_Display,serif]">
                {entry.titleKey}
              </h3>
              <p className="text-white/60 text-sm mt-2 leading-relaxed">
                {entry.descriptionKey}
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile layout */}
      <div className="flex md:hidden items-start gap-4 w-full">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2, type: 'spring' }}
          className="w-10 h-10 rounded-full bg-[#1A1A1A] border-2 border-[#D4AF37]/50 flex items-center justify-center flex-shrink-0 z-10"
        >
          {entry.icon}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex-1"
        >
          <span className="text-[#D4AF37] font-bold text-sm font-[Playfair_Display,serif]">
            {entry.year}
          </span>
          <h3 className="text-white text-lg font-semibold mt-0.5 font-[Playfair_Display,serif]">
            {entry.titleKey}
          </h3>
          <p className="text-white/60 text-sm mt-1 leading-relaxed">
            {entry.descriptionKey}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

const About: React.FC = () => {
  const { t } = useTranslation('translation');

  const philosophyRef = useRef<HTMLDivElement>(null);
  const philosophyInView = useInView(philosophyRef, { once: true, margin: '-80px' });

  const creatorRef = useRef<HTMLDivElement>(null);
  const creatorInView = useInView(creatorRef, { once: true, margin: '-80px' });

  const toddRef = useRef<HTMLDivElement>(null);
  const toddInView = useInView(toddRef, { once: true, margin: '-80px' });

  return (
    <div className="min-h-screen">
      {/* ─── Hero Section ─── */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold font-[Playfair_Display,serif] tracking-tight"
            style={{
              background: 'linear-gradient(135deg, #D4AF37, #F7E7CE, #D4AF37)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {t('aboutPage.hero.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/60 text-lg sm:text-xl mt-5 max-w-2xl mx-auto"
          >
            {t('aboutPage.hero.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* ─── Timeline Section ─── */}
      <section className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold text-center text-white font-[Playfair_Display,serif] mb-16"
          >
            {t('aboutPage.story.title')}
          </motion.h2>

          <div className="relative">
            {/* Vertical line — desktop */}
            <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#D4AF37]/60 via-[#FF1493]/30 to-[#D4AF37]/60" />
            {/* Vertical line — mobile */}
            <div className="md:hidden absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-[#D4AF37]/60 via-[#FF1493]/30 to-[#D4AF37]/60" />

            {timelineEntries.map((entry, index) => (
              <TimelineItem
                key={entry.year}
                entry={{
                  ...entry,
                  titleKey: t(entry.titleKey),
                  descriptionKey: t(entry.descriptionKey),
                }}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── The Philosophy ─── */}
      <section
        ref={philosophyRef}
        className="py-16 sm:py-24 bg-gradient-to-b from-[#0A0A0A] via-[#1A1A1A]/50 to-[#0A0A0A]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={philosophyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white font-[Playfair_Display,serif] mb-6">
                {t('aboutPage.philosophy.title')}
              </h2>
              <p className="text-white/70 leading-relaxed mb-4">
                {t('aboutPage.philosophy.p1')}
              </p>
              <p className="text-white/70 leading-relaxed">
                {t('aboutPage.philosophy.p2')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={philosophyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-[#242424] border border-[#D4AF37]/20 rounded-2xl p-8 sm:p-10">
                <FaQuoteLeft className="text-[#D4AF37]/30 text-3xl mb-4" />
                <blockquote className="text-white text-xl sm:text-2xl font-[Playfair_Display,serif] italic leading-relaxed">
                  {t('aboutPage.philosophy.quote')}
                </blockquote>
                <p className="mt-4 text-[#D4AF37] font-semibold text-sm tracking-widest uppercase">
                  — Karen Kardasha
                </p>
              </div>
              {/* Decorative glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-[#D4AF37]/10 to-[#FF1493]/10 rounded-2xl blur-xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Character vs Creator ─── */}
      <section ref={creatorRef} className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={creatorInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-[Playfair_Display,serif] mb-4">
              {t('aboutPage.creator.title')}
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              {t('aboutPage.creator.subtitle')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Renato Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={creatorInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-[#242424] border border-white/10 rounded-2xl p-8 hover:border-[#D4AF37]/30 transition-colors duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B76E79] flex items-center justify-center mb-5">
                <FaStar className="text-[#0A0A0A] text-xl" />
              </div>
              <h3 className="text-white text-2xl font-bold font-[Playfair_Display,serif] mb-3">
                Renato Shippee
              </h3>
              <p className="text-white/60 leading-relaxed text-sm">
                {t('aboutPage.creator.renato')}
              </p>
            </motion.div>

            {/* Karen Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={creatorInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="bg-[#242424] border border-white/10 rounded-2xl p-8 hover:border-[#FF1493]/30 transition-colors duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FF1493] to-[#B76E79] flex items-center justify-center mb-5">
                <FaStar className="text-white text-xl" />
              </div>
              <h3 className="text-white text-2xl font-bold font-[Playfair_Display,serif] mb-3">
                Karen Kardasha
              </h3>
              <p className="text-white/60 leading-relaxed text-sm">
                {t('aboutPage.creator.karen')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Todd Kardasha Teaser ─── */}
      <section ref={toddRef} className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={toddInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7 }}
            className="relative bg-gradient-to-br from-[#1A1A1A] to-[#242424] border border-[#D4AF37]/20 rounded-2xl p-8 sm:p-10 text-center overflow-hidden"
          >
            {/* Background shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/5 to-transparent -skew-x-12 animate-pulse" />

            <div className="relative z-10">
              <span className="text-[#D4AF37] text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">
                {t('aboutPage.todd.label')}
              </span>
              <h3 className="text-white text-2xl sm:text-3xl font-bold font-[Playfair_Display,serif] mb-3">
                Todd Kardasha
              </h3>
              <p className="text-white/60 mb-6 max-w-lg mx-auto">
                {t('aboutPage.todd.description')}
              </p>
              <motion.a
                href="https://instagram.com/toddkardasha"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-transparent border-2 border-[#D4AF37] text-[#D4AF37] rounded-xl text-sm font-semibold hover:bg-[#D4AF37]/10 transition-colors duration-200"
              >
                <FaInstagram />
                @toddkardasha
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
