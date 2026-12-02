'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

export default function ArchitectPlaceholder() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-motion="architect-plate"]',
        { y: 14 },
        { y: 0, duration: 0.55, ease: 'power2.out', clearProps: 'transform' }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={rootRef}
      className="min-h-screen bg-[#F4F4F2] text-[#18181B] px-5 sm:px-10 pt-8 pb-28"
    >
      <div className="max-w-7xl mx-auto border border-[#18181B]/20">
        <header className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#18181B]/20 font-mono text-xs uppercase tracking-[0.16em]">
          <div className="p-4 border-r border-[#18181B]/20 font-semibold">
            VELORA // STUDIO
          </div>
          <div className="p-4 sm:border-r border-[#18181B]/20 text-[#E11D48] tabular-nums">
            01 / ARCHITECT
          </div>
          <div className="hidden sm:block p-4 border-r border-[#18181B]/20 text-[#52525B]">
            SWISS GRID SYSTEM
          </div>
          <div className="hidden sm:block p-4 text-right text-[#52525B] tabular-nums">
            MILESTONE 01
          </div>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 p-8 sm:p-14 border-b lg:border-b-0 lg:border-r border-[#18181B]/20 space-y-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#52525B]">
              Blueprint Shell · Full Direction in Milestone 3
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-[-0.02em] leading-[0.95]">
              Precision structural web engineering.
            </h1>
            <p className="text-base sm:text-lg text-[#3F3F46] max-w-xl leading-relaxed">
              Modular typographic hierarchy and strict geometric rhythm engineered for advisory practices and technical firms.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                prefetch={false}
                className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 bg-[#18181B] text-white font-mono text-xs uppercase tracking-[0.18em] hover:bg-[#E11D48] transition-colors"
              >
                Request Blueprint →
              </Link>
            </div>
          </div>

          <div
            data-motion="architect-plate"
            className="lg:col-span-4 p-8 sm:p-10 bg-[#E8E8E4] flex flex-col justify-between min-h-[300px]"
          >
            <div className="flex justify-between font-mono text-xs text-[#52525B] tabular-nums">
              <span>X: 001</span>
              <span>Y: 048</span>
            </div>
            <div className="border-t border-[#18181B]/20 pt-5 space-y-2">
              <span className="inline-block w-3 h-3 bg-[#E11D48]" aria-hidden="true" />
              <p className="font-mono text-xs uppercase tracking-[0.14em]">
                1px Hairline Structural Grid
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
