import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useInView } from 'react-intersection-observer';
import {
  FaPlay,
  FaInstagram,
  FaPodcast,
  FaExternalLinkAlt,
} from 'react-icons/fa';

/* ─── types ─── */
type VideoCategory = 'all' | 'advice' | 'comedy' | 'music' | 'interviews';

interface VideoCard {
  titleKey: string;
  category: Exclude<VideoCategory, 'all'>;
  gradient: string;
}

interface PodcastCard {
  titleKey: string;
  descriptionKey: string;
  year: number;
  gradient: string;
}

interface PressCard {
  publication: string;
  headlineKey: string;
  href: string;
}

/* ─── data ─── */
const categories: { key: VideoCategory; labelKey: string }[] = [
  { key: 'all', labelKey: 'contentPage.categories.all' },
  { key: 'advice', labelKey: 'contentPage.categories.advice' },
  { key: 'comedy', labelKey: 'contentPage.categories.comedy' },
  { key: 'music', labelKey: 'contentPage.categories.music' },
  { key: 'interviews', labelKey: 'contentPage.categories.interviews' },
];

const videos: VideoCard[] = [
  { titleKey: 'contentPage.videos.v1', category: 'advice', gradient: 'from-[#D4AF37] to-[#B76E79]' },
  { titleKey: 'contentPage.videos.v2', category: 'comedy', gradient: 'from-[#FF1493] to-[#D4AF37]' },
  { titleKey: 'contentPage.videos.v3', category: 'music', gradient: 'from-[#B76E79] to-[#FF1493]' },
  { titleKey: 'contentPage.videos.v4', category: 'interviews', gradient: 'from-[#D4AF37] to-[#FF1493]' },
  { titleKey: 'contentPage.videos.v5', category: 'comedy', gradient: 'from-[#FF1493] to-[#B76E79]' },
  { titleKey: 'contentPage.videos.v6', category: 'advice', gradient: 'from-[#B76E79] to-[#D4AF37]' },
  { titleKey: 'contentPage.videos.v7', category: 'music', gradient: 'from-[#D4AF37] via-[#F7E7CE] to-[#B76E79]' },
  { titleKey: 'contentPage.videos.v8', category: 'interviews', gradient: 'from-[#FF1493] via-[#D4AF37] to-[#B76E79]' },
];

const podcasts: PodcastCard[] = [
  {
    titleKey: 'contentPage.podcasts.inteligencia.title',
    descriptionKey: 'contentPage.podcasts.inteligencia.description',
    year: 2022,
    gradient: 'from-[#D4AF37] to-[#0A0A0A]',
  },
  {
    titleKey: 'contentPage.podcasts.podcast2.title',
    descriptionKey: 'contentPage.podcasts.podcast2.description',
    year: 2023,
    gradient: 'from-[#FF1493] to-[#0A0A0A]',
  },
  {
    titleKey: 'contentPage.podcasts.podcast3.title',
    descriptionKey: 'contentPage.podcasts.podcast3.description',
    year: 2023,
    gradient: 'from-[#B76E79] to-[#0A0A0A]',
  },
];

const pressMentions: PressCard[] = [
  { publication: 'Metrópoles', headlineKey: 'contentPage.press.metropoles', href: '#' },
  { publication: 'Jornal de Brasília', headlineKey: 'contentPage.press.jornalBrasilia', href: '#' },
  { publication: 'Portal Pop Mais', headlineKey: 'contentPage.press.popMais', href: '#' },
  { publication: 'Portal Popline', headlineKey: 'contentPage.press.popline', href: '#' },
  { publication: 'DCI', headlineKey: 'contentPage.press.dci', href: '#' },
  { publication: 'Revista Lado A', headlineKey: 'contentPage.press.ladoA', href: '#' },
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
const Content: React.FC = () => {
  const { t } = useTranslation('translation');
  const [activeCategory, setActiveCategory] = useState<VideoCategory>('all');

  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [videosRef, videosInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [podcastRef, podcastInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [pressRef, pressInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [socialRef, socialInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const filteredVideos =
    activeCategory === 'all'
      ? videos
      : videos.filter((v) => v.category === activeCategory);

  const categoryBadgeColor: Record<Exclude<VideoCategory, 'all'>, string> = {
    advice: 'bg-[#D4AF37]/20 text-[#D4AF37]',
    comedy: 'bg-[#FF1493]/20 text-[#FF1493]',
    music: 'bg-[#B76E79]/20 text-[#B76E79]',
    interviews: 'bg-white/10 text-white/70',
  };

  return (
    <div className="min-h-screen">
      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#FF1493]/5 via-transparent to-transparent pointer-events-none" />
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
            {t('contentPage.hero.title')}
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-4 text-white/60 text-lg sm:text-xl max-w-xl mx-auto">
            {t('contentPage.hero.subtitle')}
          </motion.p>
        </motion.div>
      </section>

      {/* ── Video Gallery ── */}
      <section ref={videosRef} className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={videosInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl font-bold text-center mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              <span className="text-white">{t('contentPage.videoGallery.title')}</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/50 text-center mb-10 max-w-lg mx-auto">
              {t('contentPage.videoGallery.subtitle')}
            </motion.p>

            {/* category tabs */}
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-2 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                    activeCategory === cat.key
                      ? 'bg-[#D4AF37] text-[#0A0A0A]'
                      : 'bg-[#242424] text-white/60 hover:text-white hover:bg-[#242424]/80 border border-white/5'
                  }`}
                >
                  {t(cat.labelKey)}
                </button>
              ))}
            </motion.div>

            {/* video grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <AnimatePresence mode="popLayout">
                {filteredVideos.map((video, idx) => (
                  <motion.div
                    key={video.titleKey}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    whileHover={{ y: -6 }}
                    className="bg-[#242424] rounded-2xl overflow-hidden border border-white/5 group cursor-pointer"
                  >
                    {/* thumbnail */}
                    <div className="relative aspect-video overflow-hidden">
                      <div className={`absolute inset-0 bg-gradient-to-br ${video.gradient}`} />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                        <motion.div
                          whileHover={{ scale: 1.2 }}
                          className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        >
                          <FaPlay size={14} className="text-white ml-0.5" />
                        </motion.div>
                      </div>
                      {/* category badge */}
                      <span
                        className={`absolute top-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${categoryBadgeColor[video.category]}`}
                      >
                        {t(`contentPage.categories.${video.category}`)}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="text-white font-medium text-sm truncate">{t(video.titleKey)}</h3>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Podcasts ── */}
      <section ref={podcastRef} className="py-16 sm:py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={podcastInView ? 'visible' : 'hidden'}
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
              {t('contentPage.podcastSection.title')}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/50 text-center mb-12 max-w-lg mx-auto">
              {t('contentPage.podcastSection.subtitle')}
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {podcasts.map((podcast, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  whileHover={{ y: -6, boxShadow: '0 0 25px rgba(212,175,55,0.12)' }}
                  className="bg-[#1A1A1A] rounded-2xl overflow-hidden border border-white/5"
                >
                  {/* gradient header */}
                  <div className={`h-32 bg-gradient-to-br ${podcast.gradient} flex items-center justify-center`}>
                    <FaPodcast size={36} className="text-white/50" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-white font-semibold text-lg mb-1">{t(podcast.titleKey)}</h3>
                    <p className="text-white/40 text-xs mb-3">{podcast.year}</p>
                    <p className="text-white/60 text-sm leading-relaxed">{t(podcast.descriptionKey)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Media Coverage ── */}
      <section ref={pressRef} className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={pressInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl font-bold text-center mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              <span className="text-white">{t('contentPage.pressSection.title')}</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/50 text-center mb-12 max-w-lg mx-auto">
              {t('contentPage.pressSection.subtitle')}
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {pressMentions.map((press, idx) => (
                <motion.a
                  key={idx}
                  href={press.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={fadeUp}
                  whileHover={{ y: -4, borderColor: 'rgba(212,175,55,0.3)' }}
                  className="block bg-[#242424] rounded-2xl p-6 border border-white/5 group transition-colors duration-200"
                >
                  <p className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-2">
                    {press.publication}
                  </p>
                  <h3 className="text-white font-medium text-sm leading-relaxed mb-4 group-hover:text-[#D4AF37] transition-colors duration-200">
                    {t(press.headlineKey)}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-[#D4AF37] text-xs font-medium">
                    {t('common.readMore')} <FaExternalLinkAlt size={10} />
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Social Feed ── */}
      <section ref={socialRef} className="py-16 sm:py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={socialInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl font-bold mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                background: 'linear-gradient(135deg, #D4AF37, #F7E7CE)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {t('contentPage.socialFeed.title')}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/50 mb-10 max-w-lg mx-auto">
              {t('contentPage.socialFeed.subtitle')}
            </motion.p>

            {/* 3x3 instagram grid */}
            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-2 sm:gap-3 max-w-lg mx-auto mb-10">
              {[
                'from-[#D4AF37] to-[#B76E79]',
                'from-[#FF1493] to-[#D4AF37]',
                'from-[#B76E79] to-[#FF1493]',
                'from-[#D4AF37] to-[#FF1493]',
                'from-[#FF1493] to-[#B76E79]',
                'from-[#B76E79] to-[#D4AF37]',
                'from-[#D4AF37] via-[#F7E7CE] to-[#B76E79]',
                'from-[#FF1493] via-[#D4AF37] to-[#B76E79]',
                'from-[#B76E79] via-[#FF1493] to-[#D4AF37]',
              ].map((gradient, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className={`aspect-square rounded-lg bg-gradient-to-br ${gradient} cursor-pointer`}
                />
              ))}
            </motion.div>

            <motion.a
              variants={fadeUp}
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FF1493] to-[#D4AF37] text-white font-semibold rounded-xl text-sm"
            >
              <FaInstagram size={18} />
              {t('content.followOn', { platform: 'Instagram' })}
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Content;
