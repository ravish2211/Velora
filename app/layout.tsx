import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { fontVariableClasses } from '@/app/fonts';
import { LenisProvider } from '@/components/motion/LenisProvider';
import { PUBLIC_CONFIG } from '@/lib/data';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(PUBLIC_CONFIG.baseUrl),
  title: {
    default: 'Velora Digital — Web Design & Local SEO Studio',
    template: '%s | Velora Digital',
  },
  description:
    'Boutique web design and local SEO studio crafting commercial websites for clinics, real estate advisory firms, culinary brands, and professional services.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: PUBLIC_CONFIG.baseUrl,
    siteName: 'Velora Digital',
    title: 'Velora Digital — Web Design & Local SEO Studio',
    description:
      'Six distinct art-directed web design experiences built for high-trust commercial businesses.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariableClasses}>
      <body className="min-h-screen bg-[#FAF9F6] text-[#111111] antialiased selection:bg-[#111111] selection:text-white">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
