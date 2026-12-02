'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Velora root error boundary:', error.digest || error.message);
  }, [error]);

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#111111] flex items-center justify-center px-6 py-24">
      <div className="max-w-xl w-full border border-[#111111]/15 bg-white p-8 md:p-12">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#B91C1C] mb-4">
          Application Error
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight mb-4">
          Something interrupted this view.
        </h1>
        <p className="text-[#404040] leading-relaxed mb-8">
          Please retry loading the page or return to the main studio showcase.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 bg-[#111111] text-white text-sm font-medium hover:bg-[#262626] transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 border border-[#111111]/25 text-[#111111] text-sm font-medium hover:bg-[#111111]/5 transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
