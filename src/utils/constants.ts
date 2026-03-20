import type { SocialLink, Product, MusicRelease } from '../types';

// ─── Social Media Links ─────────────────────────────────────────────────────

export const SOCIAL_LINKS: Record<string, SocialLink> = {
  instagram: {
    platform: 'Instagram',
    url: 'https://www.instagram.com/karenkardasha',
    icon: 'instagram',
    handle: '@karenkardasha',
  },
  tiktok: {
    platform: 'TikTok',
    url: 'https://www.tiktok.com/@karenkardasha',
    icon: 'tiktok',
    handle: '@karenkardasha',
  },
  youtube: {
    platform: 'YouTube',
    url: 'https://www.youtube.com/@karenkardasha',
    icon: 'youtube',
    handle: '@karenkardasha',
  },
  facebook: {
    platform: 'Facebook',
    url: 'https://www.facebook.com/karenkardasha',
    icon: 'facebook',
    handle: 'Karen Kardasha',
  },
  twitter: {
    platform: 'X (Twitter)',
    url: 'https://x.com/karenkardasha',
    icon: 'twitter',
    handle: '@karenkardasha',
  },
  threads: {
    platform: 'Threads',
    url: 'https://www.threads.net/@karenkardasha',
    icon: 'threads',
    handle: '@karenkardasha',
  },
  spotify: {
    platform: 'Spotify',
    url: 'https://open.spotify.com/artist/karenkardasha',
    icon: 'spotify',
    handle: 'Karen Kardasha',
  },
  appleMusic: {
    platform: 'Apple Music',
    url: 'https://music.apple.com/artist/karen-kardasha',
    icon: 'apple-music',
    handle: 'Karen Kardasha',
  },
  amazonMusic: {
    platform: 'Amazon Music',
    url: 'https://music.amazon.com/artists/karen-kardasha',
    icon: 'amazon-music',
    handle: 'Karen Kardasha',
  },
  tidal: {
    platform: 'Tidal',
    url: 'https://tidal.com/artist/karenkardasha',
    icon: 'tidal',
    handle: 'Karen Kardasha',
  },
};

// ─── Merchandise Products ────────────────────────────────────────────────────

export const MERCHANDISE_PRODUCTS: Product[] = [
  {
    id: 'merch-001',
    name: 'Camiseta Universo Kardasha',
    nameEn: 'Kardasha Universe T-Shirt',
    price: 89.9,
    currency: 'BRL',
    image: '/images/merch/camiseta-universo.webp',
    link: 'https://karen-kardasha.creator-spring.com/listing/universo-kardasha-tee',
    category: 'apparel',
    isAvailable: true,
  },
  {
    id: 'merch-002',
    name: 'Moletom Gold Kardasha',
    nameEn: 'Gold Kardasha Hoodie',
    price: 179.9,
    currency: 'BRL',
    image: '/images/merch/moletom-gold.webp',
    link: 'https://karen-kardasha.creator-spring.com/listing/gold-kardasha-hoodie',
    category: 'apparel',
    isAvailable: true,
  },
  {
    id: 'merch-003',
    name: 'Boné Busque Negócios',
    nameEn: 'Chase Business Cap',
    price: 59.9,
    currency: 'BRL',
    image: '/images/merch/bone-negocios.webp',
    link: 'https://karen-kardasha.creator-spring.com/listing/busque-negocios-cap',
    category: 'accessories',
    isAvailable: true,
  },
  {
    id: 'merch-004',
    name: 'Caneca Daddy Noel',
    nameEn: 'Daddy Noel Mug',
    price: 49.9,
    currency: 'BRL',
    image: '/images/merch/caneca-daddy-noel.webp',
    link: 'https://karen-kardasha.creator-spring.com/listing/daddy-noel-mug',
    category: 'accessories',
    isAvailable: true,
  },
  {
    id: 'merch-005',
    name: 'Camiseta Amiga Não Julga',
    nameEn: 'Amiga Não Julga T-Shirt',
    price: 89.9,
    currency: 'BRL',
    image: '/images/merch/camiseta-amiga.webp',
    link: 'https://karen-kardasha.creator-spring.com/listing/amiga-nao-julga-tee',
    category: 'apparel',
    isAvailable: true,
  },
];

// ─── Music Releases ──────────────────────────────────────────────────────────

export const MUSIC_RELEASES: MusicRelease[] = [
  {
    id: 'release-001',
    title: 'Daddy Noel',
    artist: 'Karen Kardasha',
    featuring: null,
    releaseDate: '2024-12-01',
    coverImage: '/images/music/daddy-noel-cover.webp',
    description: 'music.releases.daddyNoel.description',
    links: {
      spotify: 'https://open.spotify.com/track/daddy-noel',
      appleMusic: 'https://music.apple.com/track/daddy-noel',
      youtube: 'https://www.youtube.com/watch?v=daddy-noel',
      amazonMusic: 'https://music.amazon.com/tracks/daddy-noel',
      tidal: 'https://tidal.com/track/daddy-noel',
    },
    isLatest: false,
  },
  {
    id: 'release-002',
    title: 'Amiga Não Julga',
    artist: 'Karen Kardasha',
    featuring: 'Tati Zaqui',
    releaseDate: '2025-03-15',
    coverImage: '/images/music/amiga-nao-julga-cover.webp',
    description: 'music.releases.amigaNaoJulga.description',
    links: {
      spotify: 'https://open.spotify.com/track/amiga-nao-julga',
      appleMusic: 'https://music.apple.com/track/amiga-nao-julga',
      youtube: 'https://www.youtube.com/watch?v=amiga-nao-julga',
      amazonMusic: 'https://music.amazon.com/tracks/amiga-nao-julga',
      tidal: 'https://tidal.com/track/amiga-nao-julga',
    },
    isLatest: true,
  },
];

// ─── Stats / Numbers ─────────────────────────────────────────────────────────

export const STATS = {
  instagram: {
    platform: 'Instagram',
    value: 5_200_000,
    label: 'stats.followers',
    formatted: '5.2M',
  },
  tiktok: {
    platform: 'TikTok',
    value: 12_800_000,
    label: 'stats.followers',
    formatted: '12.8M',
  },
  youtube: {
    platform: 'YouTube',
    value: 2_100_000,
    label: 'stats.subscribers',
    formatted: '2.1M',
  },
  totalViews: {
    platform: 'YouTube',
    value: 850_000_000,
    label: 'stats.views',
    formatted: '850M',
  },
  spotify: {
    platform: 'Spotify',
    value: 15_000_000,
    label: 'stats.streams',
    formatted: '15M',
  },
};

// ─── Site Metadata ───────────────────────────────────────────────────────────

export const SITE_CONFIG = {
  name: 'Universo Kardasha',
  tagline: 'Não busque romance. Busque negócios.',
  url: 'https://universokardasha.com',
  email: 'contato@universokardasha.com',
  businessEmail: 'business@universokardasha.com',
};
