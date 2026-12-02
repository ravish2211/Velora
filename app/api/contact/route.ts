import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { readBoundedJson } from '@/lib/request-body';
import {
  acquireDuplicateLock,
  checkRateLimit,
  completeDuplicateLock,
  extractTrustedClientIp,
  hashContactPayload,
  releaseDuplicateLock,
} from '@/lib/security';
import { escapeHTML, SERVER_CONFIG, validatePhone, validateWebUrl } from '@/lib/server-config';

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

  const rateResult = checkRateLimit('contact', ipResult.ip, 5, 15 * 60 * 1000);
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

  // Anti-spam Honeypot Check
  if (typeof body._gotcha === 'string' && body._gotcha.trim() !== '') {
    return NextResponse.json({ success: true, message: 'Enquiry received.' }, { status: 200 });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const business = typeof body.business === 'string' ? body.business.trim() : '';
  const website = typeof body.website === 'string' ? body.website.trim() : '';
  const location = typeof body.location === 'string' ? body.location.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const industry = typeof body.industry === 'string' ? body.industry.trim() : 'other';
  const budget = typeof body.budget === 'string' ? body.budget.trim() : 'professional';
  const goal = typeof body.goal === 'string' ? body.goal.trim() : '';
  const timeline = typeof body.timeline === 'string' ? body.timeline.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || name.length < 2 || name.length > 100) {
    return NextResponse.json(
      {
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Please provide a valid name (2-100 characters).',
      },
      { status: 400 }
    );
  }

  if (!business || business.length < 2 || business.length > 100) {
    return NextResponse.json(
      {
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Please provide your business name (2-100 characters).',
      },
      { status: 400 }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email) || email.length > 255) {
    return NextResponse.json(
      {
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Please provide a valid email address.',
      },
      { status: 400 }
    );
  }

  let validatedPhone = '';
  if (phone) {
    if (phone.length > 30) {
      return NextResponse.json(
        {
          success: false,
          code: 'VALIDATION_ERROR',
          message: 'Phone number exceeds maximum length.',
        },
        { status: 400 }
      );
    }
    const parsedPhone = validatePhone(phone);
    if (!parsedPhone) {
      return NextResponse.json(
        {
          success: false,
          code: 'VALIDATION_ERROR',
          message: 'Please provide a valid phone number (7-16 digits).',
        },
        { status: 400 }
      );
    }
    validatedPhone = parsedPhone;
  }

  let validatedWebsite = '';
  if (website) {
    if (website.length > 255) {
      return NextResponse.json(
        {
          success: false,
          code: 'VALIDATION_ERROR',
          message: 'Website URL is too long.',
        },
        { status: 400 }
      );
    }
    const parsedWeb = validateWebUrl(website);
    if (!parsedWeb) {
      return NextResponse.json(
        {
          success: false,
          code: 'VALIDATION_ERROR',
          message: 'Please provide a valid HTTP/HTTPS website URL.',
        },
        { status: 400 }
      );
    }
    validatedWebsite = parsedWeb;
  }

  if (location && location.length > 100) {
    return NextResponse.json(
      { success: false, code: 'VALIDATION_ERROR', message: 'Location is too long.' },
      { status: 400 }
    );
  }
  if (goal && goal.length > 100) {
    return NextResponse.json(
      {
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Goal description is too long (max 100 characters).',
      },
      { status: 400 }
    );
  }
  if (timeline && timeline.length > 100) {
    return NextResponse.json(
      {
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Timeline description is too long (max 100 characters).',
      },
      { status: 400 }
    );
  }
  if (message && message.length > 2000) {
    return NextResponse.json(
      {
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Project details message is too long (max 2000 characters).',
      },
      { status: 400 }
    );
  }

  const allowedIndustries = ['real-estate', 'restaurants', 'clinics', 'salons', 'other'];
  const industryNormMap: Record<string, string> = {
    restaurant: 'restaurants',
    clinic: 'clinics',
    salon: 'salons',
  };
  const normalizedIndustry = industryNormMap[industry] || industry;
  const validatedIndustry = allowedIndustries.includes(normalizedIndustry)
    ? normalizedIndustry
    : 'other';

  const allowedBudgets = ['essential', 'professional', 'custom'];
  const validatedBudget = allowedBudgets.includes(budget) ? budget : 'professional';

  const allowedGoals = [
    'more-enquiries',
    'more-calls',
    'better-visibility',
    'stronger-presence',
    'other',
  ];
  const validatedGoal = allowedGoals.includes(goal) ? goal : goal || 'Not specified';

  const allowedTimelines = ['asap', '1-2-weeks', '1-month', 'flexible'];
  const validatedTimeline = allowedTimelines.includes(timeline)
    ? timeline
    : timeline || 'Not specified';

  const dupKey = hashContactPayload(email, business, validatedBudget, message);
  const dupCheck = acquireDuplicateLock(dupKey);
  if (!dupCheck.ok) {
    return NextResponse.json(
      { success: false, code: dupCheck.code, message: dupCheck.message },
      { status: dupCheck.status }
    );
  }

  try {
    const resend = getResend();
    if (!resend) {
      console.error('[Contact API]: RESEND_API_KEY is not configured.');
      return NextResponse.json(
        {
          success: false,
          code: 'DELIVERY_FAILED',
          message:
            'Unable to process inquiry at this moment. Please call or message us on WhatsApp directly.',
        },
        { status: 500 }
      );
    }

    const emailText = [
      'New Website Project Inquiry via Velora Digital:',
      '----------------------------------------------',
      `Name: ${name}`,
      `Business: ${business}`,
      `Website: ${validatedWebsite || 'Not provided'}`,
      `Location: ${location || 'Not provided'}`,
      `Email: ${email}`,
      `Phone: ${validatedPhone || 'Not provided'}`,
      `Industry: ${validatedIndustry}`,
      `Budget Tier: ${validatedBudget}`,
      `Primary Goal: ${validatedGoal}`,
      `Timeline: ${validatedTimeline}`,
      '',
      'Project Details:',
      message || 'No additional details provided.',
    ].join('\n');

    const emailHtml = `
<div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; line-height: 1.6;">
  <div style="background: #0f172a; padding: 24px; border-radius: 8px 8px 0 0; color: #fff;">
    <h2 style="margin: 0; font-size: 20px; color: #d4af37;">Velora Digital — New Inquiry</h2>
  </div>
  <div style="padding: 24px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 8px 8px;">
    <p><strong>From:</strong> ${escapeHTML(name)} (${escapeHTML(business)})</p>
    <p><strong>Email:</strong> <a href="mailto:${escapeHTML(email)}">${escapeHTML(email)}</a></p>
    <p><strong>Phone:</strong> ${escapeHTML(validatedPhone || 'Not provided')}</p>
    <p><strong>Website:</strong> ${escapeHTML(validatedWebsite || 'Not provided')}</p>
    <p><strong>Location:</strong> ${escapeHTML(location || 'Not provided')}</p>
    <p><strong>Industry:</strong> ${escapeHTML(validatedIndustry)}</p>
    <p><strong>Budget Tier:</strong> ${escapeHTML(validatedBudget)}</p>
    <p><strong>Primary Goal:</strong> ${escapeHTML(validatedGoal)}</p>
    <p><strong>Timeline:</strong> ${escapeHTML(validatedTimeline)}</p>
    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;">
    <h3 style="font-size: 16px; margin-bottom: 8px;">Project Details:</h3>
    <p style="white-space: pre-wrap; background: #f8fafc; padding: 16px; border-radius: 6px; font-size: 14px;">${escapeHTML(message || 'No additional details provided.')}</p>
  </div>
</div>`;

    const safeName = name.replace(/[\r\n]/g, ' ');
    const safeBusiness = business.replace(/[\r\n]/g, ' ');

    const { error } = await resend.emails.send({
      from: SERVER_CONFIG.emailFrom,
      to: SERVER_CONFIG.systemEmail || SERVER_CONFIG.contactEmail,
      replyTo: email,
      subject: `[New Inquiry] ${safeBusiness} - ${safeName}`,
      text: emailText,
      html: emailHtml,
    });

    if (error) {
      console.error('[Resend Error]:', error.message || 'Delivery failed');
      return NextResponse.json(
        {
          success: false,
          code: 'DELIVERY_FAILED',
          message:
            'Unable to process inquiry at this moment. Please call or message us on WhatsApp directly.',
        },
        { status: 500 }
      );
    }

    completeDuplicateLock(dupKey);
    return NextResponse.json(
      {
        success: true,
        code: 'SUCCESS',
        message: 'Thank you. Your inquiry has been received. We will respond within 24 hours.',
      },
      { status: 200 }
    );
  } catch {
    console.error('[Contact API]: Unexpected delivery error.');
    return NextResponse.json(
      {
        success: false,
        code: 'DELIVERY_FAILED',
        message:
          'Unable to process inquiry at this moment. Please call or message us on WhatsApp directly.',
      },
      { status: 500 }
    );
  } finally {
    releaseDuplicateLock(dupKey);
  }
}
