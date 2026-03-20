import { motion } from 'framer-motion';
import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import MusicSpotlight from '../components/sections/MusicSpotlight';
import MerchPreview from '../components/sections/MerchPreview';
import Newsletter from '../components/sections/Newsletter';
import Marquee from '../components/ui/Marquee';

const catchphrases: string[] = [
  'Nao busque romance. Busque negocios.',
  'Universo Kardasha',
  'Trouxa e quem nao entra',
  'Amiga nao julga',
  'Boss mode ativado',
  'Karen Kardasha',
  'Dinheiro na conta, inveja no coracao',
  'Se nao faz sentido, faz dinheiro',
];

const Home: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Hero />

      <Marquee items={catchphrases} speed={35} />

      <Stats />

      <MusicSpotlight />

      <MerchPreview />

      <Newsletter />
    </motion.div>
  );
};

export default Home;
