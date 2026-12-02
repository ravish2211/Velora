'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

export default function ClassicPlaceholder() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-motion="classic-crest"]',
        { y: 12 },
        { y: 0, duration: 0.75, ease: 'power2.out', clearProps: 'transform' }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={rootRef}
      className="min-h-screen bg-[#FBF8F1] text-[#1C1917] px-6 sm:px-12 pt-12 pb-28 flex flex-col items-center"
    >
      <div className="max-w-4xl w-full border border-[#B08D57]/40 p-2">
        <div className="border border-[#1B4332]/25 px-6 sm:px-14 py-14 sm:py-20 text-center space-y-8">
          <header className="space-y-2">
            <p className="font-cinzel text-xs uppercase tracking-[0.32em] text-[#1B4332]">
              Velora Digital · Direction 02 Classic
            </p>
            <div className="mx-auto w-24 h-px bg-[#B08D57]" />
          </header>

          <h1 className="font-serif text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.08] text-[#1B4332]">
            Measured authority for established practices.
          </h1>

          <p className="text-base sm:text-lg text-[#44403C] max-w-xl mx-auto leading-relaxed">
            Bespoke serif symmetry, archival proportions, and calm editorial pacing for clinics and wealth advisory firms.
          </p>

          <div data-motion="classic-crest" className="pt-4 flex justify-center">
            <Link
              href="/contact"
              prefetch={false}
              className="inline-flex items-center justify-center min-h-[44px] px-8 py-3.5 bg-[#1B4332] text-[#FBF8F1] font-cinzel text-xs uppercase tracking-[0.22em] hover:bg-[#143326] transition-colors"
            >
              Arrange a Consultation
            </Link>
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#78716C] pt-4">
            Milestone 1 Foundation Shell · Full Direction in Milestone 4
          </p>
        </div>
      </div>
    </main>
  );
}
