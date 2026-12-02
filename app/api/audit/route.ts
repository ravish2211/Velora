import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { readBoundedJson } from '@/lib/request-body';
import {
  acquireDuplicateLock,
  checkRateLimit,
  completeDuplicateLock,
  extractTrustedClientIp,
  hashAuditPayload,
  releaseDuplicateLock,
} from '@/lib/security';
import { escapeHTML, SERVER_CONFIG, validateWebUrl } from '@/lib/server-config';

export const runtime = 'nodejs';

let resendClient: Resend | null = null;
function getResend(): Resend | null {
  if (!resendClient && SERVER_CONFIG.resendApiKey) {
    resendClient = new Resend(SERVER_CONFIG.resendApiKey);
  }
  return resendClient;
}

export async function POST(request: NextRequest) {
  const ipResult = extractTrustedClientIp(request.headers);
  if (!ipResult.ok) {
    return NextResponse.json(
      { success: false, code: ipResult.code, message: ipResult.message },
      { status: ipResult.status }
    );
  }

  const rateResult = checkRateLimit('audit', ipResult.ip, 3, 15 * 60 * 1000);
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

  const bodyResult = await readBoundedJson(request);
  if (!bodyResult.ok) {
    return NextResponse.json(
      { success: false, code: bodyResult.code, message: bodyResult.message },
      { status: bodyResult.status }
    );
  }

  const body = bodyResult.data;

  if (typeof body._gotcha === 'string' && body._gotcha.trim() !== '') {
    return NextResponse.json(
      { success: true, message: 'Audit request received.' },
      { status: 200 }
    );
  }

  const rawWebsite =
    (typeof body.website === 'string' ? body.website.trim() : '') ||
    (typeof body.url === 'string' ? body.url.trim() : '');
  const source = typeof body.source === 'string' ? body.source.trim() : 'Homepage';

  if (!rawWebsite) {
    return NextResponse.json(
      { success: false, code: 'VALIDATION_ERROR', message: 'Please provide a website URL.' },
      { status: 400 }
    );
  }

  if (rawWebsite.length > 2000) {
    return NextResponse.json(
      { success: false, code: 'VALIDATION_ERROR', message: 'Website URL is too long.' },
      { status: 400 }
    );
  }

  if (source.length > 100) {
    return NextResponse.json(
      { success: false, code: 'VALIDATION_ERROR', message: 'Source value is too long.' },
      { status: 400 }
    );
  }

  const validUrl = validateWebUrl(rawWebsite);
  if (!validUrl) {
    return NextResponse.json(
      {
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Please provide a valid HTTP/HTTPS website URL.',
      },
      { status: 400 }
    );
  }

  const dupKey = hashAuditPayload(validUrl);
  const dupCheck = acquireDuplicateLock(dupKey);
  if (!dupCheck.ok) {
    return NextResponse.json(
      { success: false, code: dupCheck.code, message: dupCheck.message },
      { status: dupCheck.status }
    );
  }

  try {
    const urlObj = new URL(validUrl);
    const safeSource = escapeHTML(source);
    const timestamp = new Date().toISOString();

    const emailText = `FREE WEBSITE AUDIT LEAD\n\nURL: ${validUrl}\nSource: ${source}\nTimestamp: ${timestamp}`;
    const emailHtml = `
<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; line-height: 1.6;">
  <div style="background: #d4af37; padding: 24px; border-radius: 8px 8px 0 0; color: #fff;">
    <h2 style="margin: 0; font-size: 20px; color: #0f172a;">Velora Digital - FREE WEBSITE AUDIT LEAD</h2>
  </div>
  <div style="padding: 24px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 8px 8px;">
    <p><strong>Website URL:</strong> <a href="${escapeHTML(validUrl)}">${escapeHTML(validUrl)}</a></p>
    <p><strong>Source:</strong> ${safeSource}</p>
    <p><strong>Timestamp:</strong> ${timestamp}</p>
  </div>
</div>`;

    const resend = getResend();
    if (resend) {
      const { error } = await resend.emails.send({
        from: SERVER_CONFIG.emailFrom,
        to: SERVER_CONFIG.systemEmail || SERVER_CONFIG.contactEmail,
        subject: `[Audit Lead] ${urlObj.hostname}`,
        text: emailText,
        html: emailHtml,
      });

      if (error) {
        console.error('[Audit Resend Error]:', error.message || 'Delivery failed');
        return NextResponse.json(
          { success: false, code: 'DELIVERY_FAILED', message: 'An internal error occurred.' },
          { status: 500 }
        );
      }
      completeDuplicateLock(dupKey);
    } else if (process.env.NODE_ENV === 'production') {
      console.error('[Audit API]: RESEND_API_KEY missing in production.');
      return NextResponse.json(
        { success: false, code: 'DELIVERY_FAILED', message: 'An internal error occurred.' },
        { status: 500 }
      );
    } else {
      console.warn('[Audit API]: Resend not configured in dev; skipping email dispatch.');
      completeDuplicateLock(dupKey);
    }

    return NextResponse.json(
      {
        success: true,
        code: 'SUCCESS',
        message: 'Your audit request has been received. We will review your site shortly.',
      },
      { status: 200 }
    );
  } catch {
    console.error('[Audit API]: Unexpected error.');
    return NextResponse.json(
      { success: false, code: 'DELIVERY_FAILED', message: 'An internal error occurred.' },
      { status: 500 }
    );
  } finally {
    releaseDuplicateLock(dupKey);
  }
}
