'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function ModernPlaceholder() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    void import('gsap').then(({ default: gsap }) => {
      if (cancelled || !rootRef.current) return;
      ctx = gsap.context(() => {
        gsap.fromTo(
          '[data-motion="modern-frame"]',
          { y: 18 },
          {
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }, el);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <main
      ref={rootRef}
      className="min-h-screen bg-[#FAF9F6] text-[#111111] px-6 sm:px-10 lg:px-16 pt-10 pb-28"
    >
      <header className="max-w-7xl mx-auto flex items-center justify-between border-b border-black/10 pb-6 mb-14">
        <span className="font-display text-lg font-bold tracking-tight">
          VELORA DIGITAL
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#2563EB] tabular-nums">
          04 / MODERN — DEFAULT
        </span>
      </header>

      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-7 space-y-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#525252]">
            Milestone 1 Foundation Shell · Full Direction in Milestone 2
          </p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[0.98] text-[#111111]">
            Commercial web design built to earn local trust.
          </h1>
          <p className="text-lg sm:text-xl text-[#404040] max-w-2xl leading-relaxed">
            Photography-led architecture and local search clarity for clinics, real estate advisory firms, and hospitality brands.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/contact"
              prefetch={false}
              className="inline-flex items-center justify-center min-h-[44px] px-7 py-3.5 rounded-full bg-[#111111] text-white text-sm font-medium tracking-wide hover:bg-[#2563EB] transition-colors"
            >
              Start a Project
            </Link>
            <Link
              href="/portfolio"
              prefetch={false}
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-3.5 rounded-full border border-black/20 text-sm font-medium text-[#111111] hover:border-black transition-colors"
            >
              Conceptual Showcase
            </Link>
          </div>
        </div>

        <div
          data-motion="modern-frame"
          className="lg:col-span-5 aspect-[4/5] rounded-3xl bg-[#EAE6DF] border border-black/10 p-8 flex flex-col justify-between relative overflow-hidden"
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-[#525252]">
            <span>Gallery Frame 04</span>
            <span className="tabular-nums">12-Col Grid</span>
          </div>
          <div className="space-y-3">
            <div className="h-px w-16 bg-[#2563EB]" />
            <p className="font-display text-2xl font-medium tracking-tight text-[#111111]">
              Asymmetric daylight canvas with deliberate negative space.
            </p>
            <p className="font-mono text-xs text-[#525252]">
              GSAP + Lenis single-loop lifecycle verified
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
