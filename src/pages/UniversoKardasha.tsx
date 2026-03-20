import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  FaBolt,
  FaLaughBeam,
  FaGem,
  FaCrown,
  FaHeart,
} from 'react-icons/fa';
import Button from '../components/ui/Button';

/* ─── Types ─── */
type ProductCategory = 'all' | 'apparel' | 'accessories' | 'drinkware';

interface Product {
  id: number;
  nameKey: string;
  price: string;
  category: ProductCategory;
  gradient: string;
  link: string;
}

interface BrandValue {
  icon: React.ReactNode;
  titleKey: string;
  descriptionKey: string;
}

/* ─── Data ─── */
const CREATOR_SPRING_BASE = 'https://karen-kardasha.creator-spring.com';

const products: Product[] = [
  {
    id: 1,
    nameKey: 'universoPage.products.joggers',
    price: '$49.99',
    category: 'apparel',
    gradient: 'from-[#D4AF37] to-[#B76E79]',
    link: CREATOR_SPRING_BASE,
  },
  {
    id: 2,
    nameKey: 'universoPage.products.iphoneCases',
    price: '$21.99',
    category: 'accessories',
    gradient: 'from-[#FF1493] to-[#D4AF37]',
    link: CREATOR_SPRING_BASE,
  },
  {
    id: 3,
    nameKey: 'universoPage.products.jerseys',
    price: '$39.99',
    category: 'apparel',
    gradient: 'from-[#B76E79] to-[#FF1493]',
    link: CREATOR_SPRING_BASE,
  },
  {
    id: 4,
    nameKey: 'universoPage.products.hoodies',
    price: '$41.99',
    category: 'apparel',
    gradient: 'from-[#D4AF37] to-[#F7E7CE]',
    link: CREATOR_SPRING_BASE,
  },
  {
    id: 5,
    nameKey: 'universoPage.products.leggings',
    price: '$44.99',
    category: 'apparel',
    gradient: 'from-[#FF1493] to-[#B76E79]',
    link: CREATOR_SPRING_BASE,
  },
  {
    id: 6,
    nameKey: 'universoPage.products.bucketHats',
    price: '$29.99',
    category: 'accessories',
    gradient: 'from-[#D4AF37] to-[#FF1493]',
    link: CREATOR_SPRING_BASE,
  },
  {
    id: 7,
    nameKey: 'universoPage.products.wineTumblers',
    price: '$24.99',
    category: 'drinkware',
    gradient: 'from-[#B76E79] to-[#D4AF37]',
    link: CREATOR_SPRING_BASE,
  },
  {
    id: 8,
    nameKey: 'universoPage.products.crewnecks',
    price: '$36.99',
    category: 'apparel',
    gradient: 'from-[#F7E7CE] to-[#D4AF37]',
    link: CREATOR_SPRING_BASE,
  },
  {
    id: 9,
    nameKey: 'universoPage.products.cropHoodies',
    price: '$34.99',
    category: 'apparel',
    gradient: 'from-[#FF1493] to-[#F7E7CE]',
    link: CREATOR_SPRING_BASE,
  },
];

const brandValues: BrandValue[] = [
  {
    icon: <FaBolt className="text-2xl" />,
    titleKey: 'universoPage.values.empowerment.title',
    descriptionKey: 'universoPage.values.empowerment.description',
  },
  {
    icon: <FaLaughBeam className="text-2xl" />,
    titleKey: 'universoPage.values.humor.title',
    descriptionKey: 'universoPage.values.humor.description',
  },
  {
    icon: <FaGem className="text-2xl" />,
    titleKey: 'universoPage.values.independence.title',
    descriptionKey: 'universoPage.values.independence.description',
  },
  {
    icon: <FaCrown className="text-2xl" />,
    titleKey: 'universoPage.values.glamour.title',
    descriptionKey: 'universoPage.values.glamour.description',
  },
  {
    icon: <FaHeart className="text-2xl" />,
    titleKey: 'universoPage.values.authenticity.title',
    descriptionKey: 'universoPage.values.authenticity.description',
  },
];

const filterKeys: { key: ProductCategory; labelKey: string }[] = [
  { key: 'all', labelKey: 'universoPage.filters.all' },
  { key: 'apparel', labelKey: 'universoPage.filters.apparel' },
  { key: 'accessories', labelKey: 'universoPage.filters.accessories' },
  { key: 'drinkware', labelKey: 'universoPage.filters.drinkware' },
];

/* ─── Component ─── */
const UniversoKardasha: React.FC = () => {
  const { t } = useTranslation('translation');
  const [activeFilter, setActiveFilter] = useState<ProductCategory>('all');

  const valuesRef = useRef<HTMLDivElement>(null);
  const valuesInView = useInView(valuesRef, { once: true, margin: '-80px' });

  const inquiryRef = useRef<HTMLDivElement>(null);
  const inquiryInView = useInView(inquiryRef, { once: true, margin: '-80px' });

  const filteredProducts =
    activeFilter === 'all'
      ? products
      : products.filter((p) => p.category === activeFilter);

  return (
    <div className="min-h-screen">
      {/* ─── Hero Section ─── */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-[#FF1493]/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold font-[Playfair_Display,serif] tracking-tight"
            style={{
              background: 'linear-gradient(135deg, #D4AF37, #F7E7CE, #D4AF37)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Universo Kardasha
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white/60 text-lg sm:text-xl mt-5 max-w-2xl mx-auto"
          >
            {t('universoPage.hero.tagline')}
          </motion.p>
        </div>
      </section>

      {/* ─── Brand Values ─── */}
      <section ref={valuesRef} className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold text-center text-white font-[Playfair_Display,serif] mb-14"
          >
            {t('universoPage.values.title')}
          </motion.h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {brandValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 20px rgba(212, 175, 55, 0.2)',
                }}
                className="bg-[#242424] border border-white/10 rounded-2xl p-5 sm:p-6 text-center hover:border-[#D4AF37]/30 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-[#FF1493]/20 flex items-center justify-center mx-auto mb-4 text-[#D4AF37]">
                  {value.icon}
                </div>
                <h3 className="text-white font-semibold text-sm sm:text-base mb-2 font-[Playfair_Display,serif]">
                  {t(value.titleKey)}
                </h3>
                <p className="text-white/50 text-xs sm:text-sm leading-relaxed">
                  {t(value.descriptionKey)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Product Catalog ─── */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-[#0A0A0A] via-[#1A1A1A]/30 to-[#0A0A0A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold text-center text-white font-[Playfair_Display,serif] mb-4"
          >
            {t('universoPage.catalog.title')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/50 text-center mb-10"
          >
            {t('universoPage.catalog.subtitle')}
          </motion.p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {filterKeys.map((filter) => (
              <motion.button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeFilter === filter.key
                    ? 'bg-[#D4AF37] text-[#0A0A0A]'
                    : 'bg-[#242424] text-white/70 border border-white/10 hover:border-[#D4AF37]/40 hover:text-white'
                }`}
              >
                {t(filter.labelKey)}
              </motion.button>
            ))}
          </div>

          {/* Product Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, type: 'spring', stiffness: 300, damping: 25 }}
                  className="bg-[#242424] border border-white/10 rounded-2xl overflow-hidden hover:border-[#D4AF37]/30 transition-colors duration-300 group"
                >
                  {/* Placeholder gradient image */}
                  <div
                    className={`h-48 sm:h-56 bg-gradient-to-br ${product.gradient} opacity-60 group-hover:opacity-80 transition-opacity duration-300 flex items-center justify-center`}
                  >
                    <span className="text-white/80 text-6xl font-bold font-[Playfair_Display,serif] drop-shadow-lg">
                      KK
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-white font-semibold text-base mb-1">
                      {t(product.nameKey)}
                    </h3>
                    <p className="text-[#D4AF37] font-bold text-lg mb-4">
                      {product.price}
                    </p>
                    <Button
                      variant="primary"
                      size="sm"
                      href={product.link}
                      className="w-full"
                    >
                      {t('shop.buyNow')}
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ─── Business Inquiries ─── */}
      <section ref={inquiryRef} className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inquiryInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-10 sm:p-14 text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-[Playfair_Display,serif] mb-4">
              {t('universoPage.business.title')}
            </h2>
            <p className="text-white/60 mb-8 max-w-lg mx-auto">
              {t('universoPage.business.description')}
            </p>
            <Link to="/contact">
              <Button variant="primary" size="lg">
                {t('universoPage.business.cta')}
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default UniversoKardasha;
