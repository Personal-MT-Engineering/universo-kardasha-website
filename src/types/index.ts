// ─── Product ─────────────────────────────────────────────────────────────────

export interface Product {
  id: string;
  name: string;
  nameEn: string;
  price: number;
  currency: 'BRL' | 'USD';
  image: string;
  link: string;
  category: 'apparel' | 'accessories' | 'digital' | 'collectible';
  isAvailable: boolean;
  description?: string;
  descriptionEn?: string;
}

// ─── Music Release ───────────────────────────────────────────────────────────

export interface MusicRelease {
  id: string;
  title: string;
  artist: string;
  featuring: string | null;
  releaseDate: string;
  coverImage: string;
  description: string;
  links: {
    spotify?: string;
    appleMusic?: string;
    youtube?: string;
    amazonMusic?: string;
    tidal?: string;
    deezer?: string;
  };
  isLatest: boolean;
  duration?: string;
  genre?: string;
}

// ─── Social Link ─────────────────────────────────────────────────────────────

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  handle: string;
  followers?: number;
}

// ─── Navigation ──────────────────────────────────────────────────────────────

export interface NavItem {
  key: string;
  labelKey: string;
  href: string;
  isExternal?: boolean;
}

// ─── Contact Form ────────────────────────────────────────────────────────────

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  inquiryType: 'brand' | 'music' | 'event' | 'press' | 'other';
  message: string;
  budget: string;
}

// ─── Stats ───────────────────────────────────────────────────────────────────

export interface StatItem {
  platform: string;
  value: number;
  label: string;
  formatted: string;
}

// ─── Newsletter ──────────────────────────────────────────────────────────────

export interface NewsletterFormData {
  email: string;
}

// ─── Theme ───────────────────────────────────────────────────────────────────

export type Theme = 'dark' | 'light';
export type Language = 'pt-BR' | 'en';
