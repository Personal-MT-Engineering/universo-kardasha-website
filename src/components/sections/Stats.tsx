import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaInstagram, FaYoutube, FaTiktok, FaEye } from 'react-icons/fa';
import Counter from '../ui/Counter';

interface StatItem {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  labelKey: string;
  platformKey: string;
}

const stats: StatItem[] = [
  {
    icon: <FaInstagram size={28} />,
    value: 6,
    suffix: 'M+',
    labelKey: 'stats.followers',
    platformKey: 'stats.instagram',
  },
  {
    icon: <FaYoutube size={28} />,
    value: 315,
    suffix: 'K+',
    labelKey: 'stats.subscribers',
    platformKey: 'stats.youtube',
  },
  {
    icon: <FaTiktok size={28} />,
    value: 1,
    suffix: 'M+',
    labelKey: 'stats.followers',
    platformKey: 'stats.tiktok',
  },
  {
    icon: <FaEye size={28} />,
    value: 50,
    suffix: 'M+',
    labelKey: 'stats.views',
    platformKey: 'stats.sectionTitle',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const Stats: React.FC = () => {
  const { t } = useTranslation('translation');

  return (
    <section className="py-16 sm:py-20 bg-[#1A1A1A] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl sm:text-4xl text-center text-[#D4AF37] mb-12"
        >
          {t('stats.sectionTitle')}
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative bg-[#242424] rounded-2xl p-6 sm:p-8 text-center border border-white/5 hover:border-[#D4AF37]/20 transition-colors duration-300"
            >
              <div className="flex justify-center mb-4 text-[#D4AF37]/80">
                {stat.icon}
              </div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
                <Counter
                  end={stat.value}
                  suffix={stat.suffix}
                  duration={2500}
                  className="text-[#D4AF37]"
                />
              </div>
              <p className="text-white/50 text-sm sm:text-base font-medium tracking-wide">
                {t(stat.platformKey)} {t(stat.labelKey)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
