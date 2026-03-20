# Universo Kardasha Website

## Overview
Official website for Karen Kardasha & Universo Kardasha brand. A modern, visually stunning React website showcasing the character, merchandise, music, and content.

## Tech Stack
- React 18 + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion (animations)
- React Router v6 (routing)
- React i18next (PT-BR/EN internationalization)
- React Hook Form + Zod (contact form validation)
- React Helmet Async (SEO)

## Architecture
- `src/components/layout/` — Navbar, Footer, Layout wrapper, LoadingScreen
- `src/components/ui/` — Reusable UI: Button, Card, Modal, Accordion, Counter, Marquee
- `src/components/sections/` — Home page sections: Hero, Stats, MusicSpotlight, MerchPreview, Newsletter
- `src/pages/` — Route pages: Home, About, UniversoKardasha, Music, Content, Contact, NotFound
- `src/i18n/` — Translation files (pt-BR, en)
- `src/hooks/` — Custom hooks (useScrollAnimation, useMediaQuery)
- `src/utils/` — Constants (social links, products, music releases)
- `src/types/` — TypeScript interfaces

## Color Palette
- Gold: #D4AF37 (primary accent)
- Hot Pink: #FF1493 (secondary accent)
- Rose Gold: #B76E79
- Champagne: #F7E7CE
- Dark: #0A0A0A (background)
- Dark Surface: #1A1A1A
- Dark Card: #242424

## Key Features
- Bilingual (Portuguese default, English secondary)
- Lazy-loaded routes with code splitting
- LGPD-compliant cookie consent
- Mobile-first responsive design
- Custom loading screen
- Animated page transitions
