// Canonical Velora Digital public configuration and SEO inventory.
// Pricing and business details preserved verbatim from src/data.js.

export const PUBLIC_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL || 'https://velora-ds6e.onrender.com',
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 73037 33735',
  whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || '917303733735',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'ravishnoob123@gmail.com',
  currencySymbol: '₹',
  pricing: {
    essential: 14999,
    professional: 34999,
    customBase: 69999,
    seoAddon: 17500,
    maintenanceAddon: 15000,
    perPage: 1500,
    baseCalculator: 10000,
  },
} as const;

export const SERVICE_SLUGS = [
  'website-design',
  'local-seo',
  'website-maintenance',
] as const;

export const INDUSTRY_SLUGS = [
  'real-estate',
  'restaurants',
  'clinics',
  'salons',
] as const;

export const LOCATION_SLUGS = [
  'gurugram',
  'delhi-ncr',
  'chandigarh',
  'bengaluru',
] as const;

export const BLOG_POSTS = [
  { slug: 'why-local-websites-fail', date: '2026-08-01' },
  { slug: 'website-cost-indian-businesses', date: '2026-08-04' },
  { slug: 'local-seo-fundamentals', date: '2026-08-08' },
  { slug: 'clinic-website-mistakes', date: '2026-08-12' },
  { slug: 'restaurant-website-conversion', date: '2026-08-15' },
  { slug: 'real-estate-website-strategy', date: '2026-08-18' },
  { slug: 'mobile-speed-core-web-vitals', date: '2026-08-22' },
  { slug: 'preparing-to-hire-web-designer', date: '2026-08-26' },
] as const;
