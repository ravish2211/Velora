'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

export default function AtelierPlaceholder() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-motion="atelier-stone"]',
        { y: 16 },
        { y: 0, duration: 0.7, ease: 'power2.out', clearProps: 'transform' }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={rootRef}
      className="min-h-screen bg-[#F3EFE8] text-[#1F1D1A] px-6 sm:px-12 pt-10 pb-28"
    >
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between pb-10">
          <span className="font-serif text-xl tracking-wide">Velora Atelier</span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A4A2D] tabular-nums">
            05 / ATELIER
          </span>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div
            data-motion="atelier-stone"
            className="md:col-span-5 aspect-[3/4] rounded-[2.25rem] bg-[#E5DDD0] border border-[#1F1D1A]/10 p-8 flex flex-col justify-end"
          >
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#9A4A2D] mb-2">
              Tactile Vessel
            </span>
            <p className="font-serif text-xl text-[#1F1D1A]">
              Warm stone &amp; terracotta craft composition.
            </p>
          </div>

          <div className="md:col-span-7 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#6B645B]">
              Studio Craft Shell · Full Direction in Milestone 6
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight leading-[1.06]">
              Warm, tactile digital spaces for hospitality &amp; craft.
            </h1>
            <p className="text-base sm:text-lg text-[#4E4840] max-w-xl leading-relaxed">
              Human-centered photography framing and unhurried motion tailored for boutique restaurants, clinics, and studios.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                prefetch={false}
                className="inline-flex items-center justify-center min-h-[44px] px-7 py-3.5 rounded-full bg-[#9A4A2D] text-[#FBF8F4] text-sm font-medium hover:bg-[#7D3A21] transition-colors"
              >
                Book a Studio Call
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
