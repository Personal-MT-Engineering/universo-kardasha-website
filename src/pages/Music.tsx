import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useInView } from 'react-intersection-observer';
import {
  FaSpotify,
  FaApple,
  FaAmazon,
  FaPlay,
} from 'react-icons/fa';
import { SiTidal } from 'react-icons/si';

/* ─── types ─── */
interface StreamingLink {
  icon: React.ReactNode;
  label: string;
  href: string;
  color: string;
}

interface Release {
  titleKey: string;
  descriptionKey: string;
  year: number;
  featuring?: string;
  gradient: string;
}

interface MusicVideo {
  titleKey: string;
  gradient: string;
}

/* ─── data ─── */
const streamingLinks: StreamingLink[] = [
  {
    icon: <FaSpotify size={20} />,
    label: 'Spotify',
    href: 'https://open.spotify.com/artist/3SOkvlcTtvZX8i6jo0f4kP',
    color: '#1DB954',
  },
  {
    icon: <FaApple size={20} />,
    label: 'Apple Music',
    href: 'https://music.apple.com/us/artist/karen-kardasha/1545799593',
    color: '#FC3C44',
  },
  {
    icon: <FaAmazon size={20} />,
    label: 'Amazon Music',
    href: 'https://music.amazon.com/artists/B08R55DCPZ/karen-kardasha',
    color: '#FF9900',
  },
  {
    icon: <SiTidal size={20} />,
    label: 'TIDAL',
    href: 'https://tidal.com/browse/artist/22749715',
    color: '#00FFFF',
  },
];

const discography: Release[] = [
  {
    titleKey: 'musicPage.discography.amigaNaoJulga.title',
    descriptionKey: 'musicPage.discography.amigaNaoJulga.description',
    year: 2021,
    featuring: 'Tati Zaqui & Renato Shippee',
    gradient: 'from-[#FF1493] via-[#D4AF37] to-[#B76E79]',
  },
  {
    titleKey: 'musicPage.discography.daddyNoel.title',
    descriptionKey: 'musicPage.discography.daddyNoel.description',
    year: 2020,
    gradient: 'from-[#D4AF37] via-[#F7E7CE] to-[#B76E79]',
  },
  {
    titleKey: 'musicPage.discography.single3.title',
    descriptionKey: 'musicPage.discography.single3.description',
    year: 2022,
    gradient: 'from-[#B76E79] via-[#FF1493] to-[#D4AF37]',
  },
  {
    titleKey: 'musicPage.discography.single4.title',
    descriptionKey: 'musicPage.discography.single4.description',
    year: 2023,
    gradient: 'from-[#D4AF37] via-[#FF1493] to-[#B76E79]',
  },
];

const musicVideos: MusicVideo[] = [
  {
    titleKey: 'musicPage.videos.amigaNaoJulga',
    gradient: 'from-[#FF1493] to-[#D4AF37]',
  },
  {
    titleKey: 'musicPage.videos.daddyNoel',
    gradient: 'from-[#D4AF37] to-[#B76E79]',
  },
  {
    titleKey: 'musicPage.videos.behindTheScenes',
    gradient: 'from-[#B76E79] to-[#FF1493]',
  },
];

/* ─── animation helpers ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ─── component ─── */
const Music: React.FC = () => {
  const { t } = useTranslation('translation');
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [featuredRef, featuredInView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const [discoRef, discoInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [videosRef, videosInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden"
      >
        {/* background glow */}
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
            {t('musicPage.hero.title')}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-white/60 text-lg sm:text-xl max-w-xl mx-auto"
          >
            {t('musicPage.hero.subtitle')}
          </motion.p>
        </motion.div>
      </section>

      {/* ── Featured Release ── */}
      <section ref={featuredRef} className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={featuredInView ? 'visible' : 'hidden'}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="bg-[#1A1A1A] rounded-3xl overflow-hidden border border-[#D4AF37]/10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* placeholder album art */}
              <div className="relative aspect-square lg:aspect-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF1493] via-[#D4AF37] to-[#B76E79]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="w-32 h-32 sm:w-48 sm:h-48 rounded-full border-4 border-white/20 flex items-center justify-center"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#0A0A0A]" />
                  </motion.div>
                </div>
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#FF1493] text-white text-xs font-semibold rounded-full uppercase tracking-wider">
                  {t('musicPage.featured.badge')}
                </span>
              </div>

              {/* info */}
              <div className="p-8 sm:p-12 flex flex-col justify-center">
                <h2
                  className="text-3xl sm:text-4xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {t('musicPage.featured.title')}
                </h2>
                <p className="text-[#D4AF37] text-sm font-medium mb-1">
                  {t('music.featuring')} Tati Zaqui &amp; Renato Shippee
                </p>
                <p className="text-white/40 text-sm mb-6">2021</p>
                <p className="text-white/70 leading-relaxed mb-8">
                  {t('musicPage.featured.description')}
                </p>

                {/* streaming buttons */}
                <div className="flex flex-wrap gap-3">
                  {streamingLinks.map((link) => (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#242424] border border-white/10 rounded-xl text-sm font-medium text-white/80 hover:border-[#D4AF37]/30 transition-colors duration-200"
                    >
                      <span style={{ color: link.color }}>{link.icon}</span>
                      {link.label}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Discography Grid ── */}
      <section ref={discoRef} className="py-16 sm:py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate={discoInView ? 'visible' : 'hidden'}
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
              {t('musicPage.discographyTitle')}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/50 text-center mb-12 max-w-lg mx-auto">
              {t('musicPage.discographySubtitle')}
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {discography.map((release, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  whileHover={{ y: -8, boxShadow: '0 0 30px rgba(212,175,55,0.15)' }}
                  className="bg-[#242424] rounded-2xl overflow-hidden border border-white/5 group cursor-pointer"
                >
                  {/* placeholder art */}
                  <div className="relative aspect-square overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${release.gradient}`} />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                      <FaPlay size={28} className="text-white" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-semibold text-sm truncate">
                      {t(release.titleKey)}
                    </h3>
                    {release.featuring && (
                      <p className="text-[#D4AF37] text-xs mt-0.5">
                        {t('music.featuring')} {release.featuring}
                      </p>
                    )}
                    <p className="text-white/40 text-xs mt-1">{release.year}</p>
                    {/* streaming icons row */}
                    <div className="flex items-center gap-3 mt-3">
                      {streamingLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white/30 hover:text-white/70 transition-colors duration-200"
                          aria-label={link.label}
                        >
                          {link.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Music Videos ── */}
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
              style={{
                fontFamily: "'Playfair Display', serif",
                background: 'linear-gradient(135deg, #D4AF37, #F7E7CE)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {t('musicPage.videosTitle')}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/50 text-center mb-12 max-w-lg mx-auto">
              {t('musicPage.videosSubtitle')}
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {musicVideos.map((video, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  whileHover={{ scale: 1.03 }}
                  className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group"
                  onClick={() => setActiveVideo(activeVideo === idx ? null : idx)}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${video.gradient}`} />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3 border border-white/30"
                    >
                      <FaPlay size={18} className="text-white ml-1" />
                    </motion.div>
                    <p className="text-white font-medium text-sm">{t(video.titleKey)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Music;
