import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#111111] flex items-center justify-center px-6 py-24">
      <div className="max-w-xl w-full border border-[#111111]/15 bg-white p-8 md:p-12">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#525252] mb-4">
          404 — Page Not Found
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">
          This route does not exist.
        </h1>
        <p className="text-[#404040] leading-relaxed mb-8">
          The page you requested has moved or is no longer available. Return to Velora Digital to explore our six web design and local SEO experiences.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 bg-[#111111] text-white text-sm font-medium tracking-wide hover:bg-[#262626] transition-colors"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
