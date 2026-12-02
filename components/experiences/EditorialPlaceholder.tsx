'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

export default function EditorialPlaceholder() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-motion="editorial-col"]',
        { y: 16 },
        { y: 0, duration: 0.65, ease: 'power3.out', clearProps: 'transform' }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={rootRef}
      className="min-h-screen bg-white text-[#0F172A] px-6 sm:px-10 lg:px-16 pt-8 pb-28"
    >
      <div className="max-w-7xl mx-auto">
        <header className="border-y-2 border-[#0F172A] py-4 mb-12 flex flex-wrap items-center justify-between gap-4">
          <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight">
            The Velora Broadsheet
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#EA580C] tabular-nums">
            03 / EDITORIAL · ISSUE NO. 01
          </span>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-[#0F172A]/20 pb-14">
          <div className="lg:col-span-8 space-y-6 lg:pr-8 lg:border-r border-[#0F172A]/15">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#EA580C]">
              Feature Story · Full Direction in Milestone 5
            </p>
            <h1 className="font-serif text-5xl sm:text-7xl font-normal tracking-[-0.02em] leading-[0.98]">
              Stories that turn local discovery into booked clients.
            </h1>
            <p className="text-lg text-[#334155] max-w-2xl leading-relaxed">
              Magazine-grade typographic cadence pairing expressive serif headlines with crisp reporting columns.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                prefetch={false}
                className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 bg-[#0F172A] text-white text-sm font-medium hover:bg-[#EA580C] transition-colors"
              >
                Commission an Audit
              </Link>
            </div>
          </div>

          <aside
            data-motion="editorial-col"
            className="lg:col-span-4 flex flex-col justify-between bg-[#F8FAFC] p-7 border border-[#0F172A]/10"
          >
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#475569]">
                Column Notes
              </p>
              <p className="font-serif text-2xl leading-snug text-[#0F172A]">
                Multi-column broadsheet rhythm built for culinary and lifestyle brands.
              </p>
            </div>
            <p className="font-mono text-xs text-[#64748B] pt-8">
              Milestone 1 Foundation Shell
            </p>
          </aside>
        </section>
      </div>
    </main>
  );
}
