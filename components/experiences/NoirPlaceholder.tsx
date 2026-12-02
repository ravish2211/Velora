'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

export default function NoirPlaceholder() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-motion="noir-frame"]',
        { y: 18 },
        { y: 0, duration: 0.8, ease: 'power3.out', clearProps: 'transform' }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={rootRef}
      className="min-h-screen bg-[#09090B] text-[#F4F4F5] px-6 sm:px-12 lg:px-16 pt-10 pb-28"
    >
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center justify-between border-b border-white/10 pb-6 mb-14">
          <span className="font-display text-base uppercase tracking-[0.22em]">
            VELORA NOIR
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4AF37] tabular-nums">
            06 / NOIR
          </span>
        </header>

        <section className="space-y-12">
          <div className="max-w-4xl space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
              Obsidian Shell · Full Direction in Milestone 7
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.98] text-white">
              Quiet luxury framed in obsidian contrast.
            </h1>
            <p className="text-lg text-[#A1A1AA] max-w-2xl leading-relaxed">
              Widescreen cinematic pacing and restrained champagne-gold hairlines for flagship real estate and private brands.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                prefetch={false}
                className="inline-flex items-center justify-center min-h-[44px] px-7 py-3.5 border border-[#D4AF37] text-[#F4F4F5] font-mono text-xs uppercase tracking-[0.2em] hover:bg-[#D4AF37] hover:text-[#09090B] transition-colors"
              >
                Private Inquiry
              </Link>
            </div>
          </div>

          <div
            data-motion="noir-frame"
            className="w-full aspect-[21/9] min-h-[200px] border border-white/15 bg-gradient-to-br from-[#18181B] to-[#09090B] p-8 flex items-end justify-between"
          >
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
              21:9 Widescreen Frame
            </span>
            <span className="font-mono text-xs text-[#A1A1AA]">
              Milestone 1 Foundation Shell
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
