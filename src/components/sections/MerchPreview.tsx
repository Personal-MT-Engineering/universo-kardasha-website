import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaShoppingBag } from 'react-icons/fa';
import Button from '../ui/Button';

interface Product {
  nameKey: string;
  fallbackName: string;
  price: string;
  gradient: string;
  url: string;
}

const STORE_BASE_URL = 'https://karen-kardasha.creator-spring.com';

const products: Product[] = [
  {
    nameKey: 'Pullover Hoodie',
    fallbackName: 'Pullover Hoodie',
    price: '$41.99',
    gradient: 'linear-gradient(135deg, #D4AF37 0%, #1A1A1A 100%)',
    url: `${STORE_BASE_URL}`,
  },
  {
    nameKey: 'iPhone Case',
    fallbackName: 'iPhone Case',
    price: '$21.99',
    gradient: 'linear-gradient(135deg, #FF1493 0%, #0A0A0A 100%)',
    url: `${STORE_BASE_URL}`,
  },
  {
    nameKey: 'Bucket Hat',
    fallbackName: 'Bucket Hat',
    price: '$29.99',
    gradient: 'linear-gradient(135deg, #B76E79 0%, #1A1A1A 100%)',
    url: `${STORE_BASE_URL}`,
  },
  {
    nameKey: 'Wine Tumbler',
    fallbackName: 'Wine Tumbler',
    price: '$24.99',
    gradient: 'linear-gradient(135deg, #F7E7CE 0%, #242424 100%)',
    url: `${STORE_BASE_URL}`,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const MerchPreview: React.FC = () => {
  const { t } = useTranslation('translation');

  return (
    <section className="py-20 sm:py-28 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#D4AF37] mb-3">
            {t('shop.storeTitle')}
          </h2>
          <p className="text-white/50 text-base sm:text-lg">
            {t('shop.sectionSubtitle')}
          </p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((product, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                y: -8,
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
              }}
              className="bg-[#242424] rounded-2xl overflow-hidden border border-white/5 hover:border-[#D4AF37]/20 transition-colors duration-300 group"
            >
              {/* Product Image Placeholder */}
              <div
                className="aspect-square flex items-center justify-center"
                style={{ background: product.gradient }}
              >
                <FaShoppingBag
                  className="text-white/20 group-hover:text-white/30 transition-colors duration-300"
                  size={48}
                />
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h3 className="text-white font-semibold text-base mb-1">
                  {product.fallbackName}
                </h3>
                <p className="text-[#D4AF37] font-bold text-lg mb-4">
                  {product.price}
                </p>
                <Button
                  href={product.url}
                  variant="secondary"
                  size="sm"
                  className="w-full"
                >
                  {t('shop.shopNow')}
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center mt-10"
        >
          <Button href={STORE_BASE_URL} variant="primary" size="md">
            {t('shop.viewAll')}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default MerchPreview;
