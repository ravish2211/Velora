export const VALID_EXPERIENCES = [
  'architect',
  'classic',
  'editorial',
  'modern',
  'atelier',
  'noir',
] as const;

export type ExperienceId = (typeof VALID_EXPERIENCES)[number];

export const DEFAULT_EXPERIENCE: ExperienceId = 'modern';

export interface ExperienceMeta {
  id: ExperienceId;
  num: string;
  name: string;
  tagline: string;
  accentHex: string;
  bgHex: string;
  isDark: boolean;
}

export const EXPERIENCES: ExperienceMeta[] = [
  {
    id: 'modern',
    num: '04',
    name: 'MODERN',
    tagline: 'Spatial Exhibition · 3 Client Worlds',
    accentHex: '#2563EB',
    bgHex: '#F5F2EC',
    isDark: false,
  },
  {
    id: 'architect',
    num: '01',
    name: 'ARCHITECT',
    tagline: 'Structured · Conversion Blueprint',
    accentHex: '#D4AF37',
    bgHex: '#0A0D12',
    isDark: true,
  },
  {
    id: 'classic',
    num: '02',
    name: 'CLASSIC',
    tagline: 'Timeless · Editorial Monograph',
    accentHex: '#1C1917',
    bgHex: '#FAF7F2',
    isDark: false,
  },
  {
    id: 'editorial',
    num: '03',
    name: 'EDITORIAL',
    tagline: 'Cultural · Broadsheet Lookbook',
    accentHex: '#B91C1C',
    bgHex: '#F7F6F2',
    isDark: false,
  },
  {
    id: 'atelier',
    num: '05',
    name: 'ATELIER',
    tagline: 'Warm · Tactile Workshop',
    accentHex: '#9C4A2F',
    bgHex: '#F3EFE6',
    isDark: false,
  },
  {
    id: 'noir',
    num: '06',
    name: 'NOIR',
    tagline: 'Bold · Widescreen Cinema',
    accentHex: '#C8B28E',
    bgHex: '#09090B',
    isDark: true,
  },
];

export function isValidExperience(value: string | null | undefined): value is ExperienceId {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return (VALID_EXPERIENCES as readonly string[]).includes(normalized);
}

/**
 * Precedence: Valid URL ?exp= > Valid velora_exp cookie > 'modern' default.
 */
export function resolveExperienceId(
  queryExp?: string | string[] | null,
  cookieExp?: string | null
): ExperienceId {
  const rawQuery = Array.isArray(queryExp) ? queryExp[0] : queryExp;
  if (isValidExperience(rawQuery)) {
    return rawQuery.trim().toLowerCase() as ExperienceId;
  }
  if (isValidExperience(cookieExp)) {
    return cookieExp.trim().toLowerCase() as ExperienceId;
  }
  return DEFAULT_EXPERIENCE;
}
