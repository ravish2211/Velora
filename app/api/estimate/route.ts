import { NextRequest, NextResponse } from 'next/server';
import { PUBLIC_CONFIG } from '@/lib/data';
import { checkRateLimit, extractTrustedClientIp } from '@/lib/security';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  const ipResult = extractTrustedClientIp(request.headers);
  if (!ipResult.ok) {
    return NextResponse.json(
      { success: false, code: ipResult.code, message: ipResult.message },
      { status: ipResult.status }
    );
  }

  const rateResult = checkRateLimit('estimate', ipResult.ip, 60, 60 * 1000);
  if (!rateResult.ok) {
    const headers: HeadersInit =
      rateResult.status === 429
        ? { 'Retry-After': String(rateResult.retryAfterSeconds) }
        : {};
    return NextResponse.json(
      { success: false, code: rateResult.code, message: rateResult.message },
      { status: rateResult.status, headers }
    );
  }

  const { searchParams } = request.nextUrl;
  const parsedPages = parseInt(searchParams.get('pages') || '', 10);
  const pages = Math.max(1, Math.min(50, Number.isNaN(parsedPages) ? 5 : parsedPages));
  const seo = searchParams.get('seo') === 'true';
  const maint = searchParams.get('maint') === 'true';

  let total = PUBLIC_CONFIG.pricing.baseCalculator + pages * PUBLIC_CONFIG.pricing.perPage;
  if (seo) total += PUBLIC_CONFIG.pricing.seoAddon;
  if (maint) total += PUBLIC_CONFIG.pricing.maintenanceAddon;

  return NextResponse.json(
    {
      estimate: total,
      formatted: `${PUBLIC_CONFIG.currencySymbol}${total.toLocaleString('en-IN')}`,
    },
    { status: 200 }
  );
}
