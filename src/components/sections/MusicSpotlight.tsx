import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaSpotify, FaApple, FaAmazon, FaMusic } from 'react-icons/fa';
import { SiTidal } from 'react-icons/si';

interface StreamingPlatform {
  name: string;
  icon: React.ReactNode;
  url: string;
  color: string;
}

const streamingPlatforms: StreamingPlatform[] = [
  {
    name: 'Spotify',
    icon: <FaSpotify size={20} />,
    url: 'https://open.spotify.com/artist/5jEunUXMbFMgSqsTFxkJsT',
    color: 'bg-[#1DB954] hover:bg-[#1ed760]',
  },
  {
    name: 'Apple Music',
    icon: <FaApple size={20} />,
    url: 'https://music.apple.com/us/artist/karen-kardasha/1635797218',
    color: 'bg-[#FF1493] hover:bg-[#FF69B4]',
  },
  {
    name: 'Amazon',
    icon: <FaAmazon size={20} />,
    url: 'https://music.amazon.com/artists/B0B6VYXKNJ/karen-kardasha',
    color: 'bg-[#FF9900] hover:bg-[#FFB347]',
  },
  {
    name: 'TIDAL',
    icon: <SiTidal size={20} />,
    url: 'https://tidal.com/browse/artist/35918498',
    color: 'bg-[#000000] border border-white/20 hover:bg-[#1A1A1A]',
  },
];

const MusicSpotlight: React.FC = () => {
  const { t } = useTranslation('translation');

  return (
    <section className="py-20 sm:py-28 bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[#D4AF37]/60 text-sm font-semibold uppercase tracking-[0.2em] mb-4 text-center lg:text-left"
        >
          {t('music.spotlightTitle')}
        </motion.p>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Album Art Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="flex-shrink-0 w-full max-w-sm lg:w-[380px]"
          >
            <div
              className="aspect-square rounded-2xl flex items-center justify-center border border-white/5 shadow-2xl shadow-black/30"
              style={{
                background:
                  'linear-gradient(135deg, #D4AF37 0%, #FF1493 50%, #B76E79 100%)',
              }}
            >
              <FaMusic className="text-white/30" size={80} />
            </div>
          </motion.div>

          {/* Song Info */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            className="flex-1 text-center lg:text-left"
          >
            <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest uppercase bg-[#FF1493]/20 text-[#FF1493] rounded-full mb-4">
              {t('music.newRelease')}
            </span>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white font-bold mb-2">
              {t('music.releases.amigaNaoJulga.title')}
            </h2>

            <p className="text-white/50 text-lg mb-6">
              {t('music.featuring')} Tati Zaqui
            </p>

            <p className="text-white/60 text-base sm:text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              {t('music.releases.amigaNaoJulga.description')}
            </p>

            {/* Streaming Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              {streamingPlatforms.map((platform) => (
                <motion.a
                  key={platform.name}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-medium transition-colors duration-200 ${platform.color}`}
                >
                  {platform.icon}
                  {platform.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MusicSpotlight;
