import 'server-only';

export const SERVER_CONFIG = {
  baseUrl: process.env.BASE_URL || 'https://velora-ds6e.onrender.com',
  contactEmail: process.env.CONTACT_EMAIL || 'ravishnoob123@gmail.com',
  systemEmail: process.env.SYSTEM_EMAIL || 'jyotimalhotraf9@gmail.com',
  emailFrom: process.env.EMAIL_FROM || 'Velora Digital <onboarding@resend.dev>',
  resendApiKey: process.env.RESEND_API_KEY || '',
} as const;

export function escapeHTML(str: string): string {
  if (!str) return '';
  return String(str).replace(
    /[&<>'"]/g,
    (tag) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;',
      })[tag] || tag
  );
}

export function validateWebUrl(input: unknown): string | null {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed || trimmed.length > 2000) return null;

  const schemeMatch = trimmed.match(/^([a-zA-Z][a-zA-Z0-9+.-]*):(?!\d)/);
  let toParse = trimmed;
  if (schemeMatch) {
    const scheme = schemeMatch[1].toLowerCase();
    if (scheme !== 'http' && scheme !== 'https') {
      return null;
    }
  } else {
    toParse = 'https://' + trimmed;
  }

  try {
    const u = new URL(toParse);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    if (!u.hostname || (!u.hostname.includes('.') && u.hostname !== 'localhost')) return null;
    if (u.hostname.startsWith('.') || u.hostname.endsWith('.')) return null;
    return u.href;
  } catch {
    return null;
  }
}

export function validatePhone(input: unknown): string | null {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (!/^[+\d\s\-().]{7,30}$/.test(trimmed)) return null;
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 16) return null;
  return trimmed;
}
