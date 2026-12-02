import 'server-only';
import { createHash } from 'crypto';
import { isIP } from 'net';

/**
 * Single-instance in-memory security primitives for Render Node 24.
 * NOTE: In-memory state resets on process restart and is not shared across multiple instances.
 * Scaling beyond 1 Render instance requires migrating these stores to Redis/Upstash.
 */

const MAX_MAP_KEYS = 5000;
const IN_FLIGHT_TTL_MS = 30_000; // 30s abandonment release guard
const COMPLETED_COOLDOWN_MS = 60_000; // 60s duplicate suppression cooldown

export type IpExtractionResult =
  | { ok: true; ip: string }
  | { ok: false; status: 503; code: 'CLIENT_IP_UNAVAILABLE'; message: string };

function normalizeIp(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  // Strip IPv4-mapped IPv6 prefix ::ffff:x.x.x.x
  const stripped = trimmed.toLowerCase().startsWith('::ffff:')
    ? trimmed.slice(7)
    : trimmed;
  return isIP(stripped) ? stripped.toLowerCase() : null;
}

/**
 * Trusted Render client-IP extraction:
 * - Production: relies on validated CF-Connecting-IP (provided by Render's Cloudflare edge).
 *   Fails closed with 503 CLIENT_IP_UNAVAILABLE if missing or malformed.
 * - Non-production (local dev/tests): accepts CF-Connecting-IP if present, else 127.0.0.1.
 */
export function extractTrustedClientIp(
  headers: Headers,
  nodeEnv: string | undefined = process.env.NODE_ENV
): IpExtractionResult {
  const cfIpRaw = headers.get('cf-connecting-ip');
  if (cfIpRaw !== null) {
    const normalized = normalizeIp(cfIpRaw);
    if (normalized) {
      return { ok: true, ip: normalized };
    }
    return {
      ok: false,
      status: 503,
      code: 'CLIENT_IP_UNAVAILABLE',
      message: 'Unable to verify client origin. Please call or message us on WhatsApp directly.',
    };
  }

  if (nodeEnv !== 'production') {
    return { ok: true, ip: '127.0.0.1' };
  }

  return {
    ok: false,
    status: 503,
    code: 'CLIENT_IP_UNAVAILABLE',
    message: 'Unable to verify client origin. Please call or message us on WhatsApp directly.',
  };
}

// ========================================================================== //
// Bounded Sliding-Window Rate Limiter                                        //
// ========================================================================== //

export type RateLimitBucket = 'contact' | 'audit' | 'estimate';

const rateBuckets = new Map<RateLimitBucket, Map<string, number[]>>();

function getBucketMap(bucket: RateLimitBucket): Map<string, number[]> {
  let map = rateBuckets.get(bucket);
  if (!map) {
    map = new Map<string, number[]>();
    rateBuckets.set(bucket, map);
  }
  return map;
}

function pruneExpiredRateEntries(map: Map<string, number[]>, cutoff: number): void {
  for (const [key, timestamps] of map.entries()) {
    const valid = timestamps.filter((t) => t > cutoff);
    if (valid.length === 0) {
      map.delete(key);
    } else if (valid.length !== timestamps.length) {
      map.set(key, valid);
    }
  }
}

export type RateLimitResult =
  | { ok: true }
  | { ok: false; status: 429; code: 'RATE_LIMITED'; retryAfterSeconds: number; message: string }
  | { ok: false; status: 503; code: 'RATE_LIMITER_CAPACITY_EXCEEDED'; message: string };

export function checkRateLimit(
  bucket: RateLimitBucket,
  clientIp: string,
  maxRequests: number,
  windowMs: number,
  now: number = Date.now()
): RateLimitResult {
  const map = getBucketMap(bucket);
  const cutoff = now - windowMs;

  let existing = map.get(clientIp);
  if (!existing && map.size >= MAX_MAP_KEYS) {
    pruneExpiredRateEntries(map, cutoff);
    if (map.size >= MAX_MAP_KEYS) {
      return {
        ok: false,
        status: 503,
        code: 'RATE_LIMITER_CAPACITY_EXCEEDED',
        message: 'Service temporarily busy. Please call or message us on WhatsApp directly.',
      };
    }
  }

  const recent = (existing || []).filter((t) => t > cutoff);
  if (recent.length >= maxRequests) {
    map.set(clientIp, recent);
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    return {
      ok: false,
      status: 429,
      code: 'RATE_LIMITED',
      retryAfterSeconds,
      message: 'Too many requests. Please wait a moment or contact us by phone or WhatsApp.',
    };
  }

  recent.push(now);
  map.set(clientIp, recent);
  return { ok: true };
}

// ========================================================================== //
// Concurrency-Safe Duplicate Suppression (Single-Process)                    //
// ========================================================================== //

const inFlightMap = new Map<string, number>();
const completedMap = new Map<string, number>();

export function hashContactPayload(
  email: string,
  business: string,
  budget: string,
  message: string
): string {
  const normalized = [
    'contact',
    email.trim().toLowerCase(),
    business.trim().toLowerCase(),
    budget.trim().toLowerCase(),
    message.trim(),
  ].join('|');
  return createHash('sha256').update(normalized).digest('hex');
}

export function hashAuditPayload(validUrl: string): string {
  const normalized = ['audit', validUrl.trim().toLowerCase()].join('|');
  return createHash('sha256').update(normalized).digest('hex');
}

function pruneExpiredDuplicates(now: number): void {
  for (const [k, ts] of inFlightMap.entries()) {
    if (now - ts > IN_FLIGHT_TTL_MS) inFlightMap.delete(k);
  }
  for (const [k, ts] of completedMap.entries()) {
    if (now - ts > COMPLETED_COOLDOWN_MS) completedMap.delete(k);
  }
}

export type DuplicateCheckResult =
  | { ok: true }
  | {
      ok: false;
      status: 409;
      code: 'DUPLICATE_IN_FLIGHT' | 'DUPLICATE_RECENTLY_SUBMITTED';
      message: string;
    };

export function acquireDuplicateLock(key: string, now: number = Date.now()): DuplicateCheckResult {
  pruneExpiredDuplicates(now);

  const completedAt = completedMap.get(key);
  if (completedAt !== undefined && now - completedAt <= COMPLETED_COOLDOWN_MS) {
    return {
      ok: false,
      status: 409,
      code: 'DUPLICATE_RECENTLY_SUBMITTED',
      message: 'We just received this exact inquiry. Please wait a minute before resubmitting.',
    };
  }

  const startedAt = inFlightMap.get(key);
  if (startedAt !== undefined && now - startedAt <= IN_FLIGHT_TTL_MS) {
    return {
      ok: false,
      status: 409,
      code: 'DUPLICATE_IN_FLIGHT',
      message: 'Your submission is already being processed. Please wait a moment.',
    };
  }

  if (inFlightMap.size >= MAX_MAP_KEYS) {
    // Never evict active in-flight locks; fail safe if truly exhausted
    return {
      ok: false,
      status: 409,
      code: 'DUPLICATE_IN_FLIGHT',
      message: 'Service busy processing active submissions. Please retry shortly.',
    };
  }

  inFlightMap.set(key, now);
  return { ok: true };
}

export function completeDuplicateLock(key: string, now: number = Date.now()): void {
  if (completedMap.size >= MAX_MAP_KEYS) {
    pruneExpiredDuplicates(now);
    if (completedMap.size >= MAX_MAP_KEYS) {
      const oldestKey = completedMap.keys().next().value;
      if (oldestKey) completedMap.delete(oldestKey);
    }
  }
  completedMap.set(key, now);
}

export function releaseDuplicateLock(key: string): void {
  inFlightMap.delete(key);
}

/** Test-only reset helper (never exported to client bundles due to server-only). */
export function __resetSecurityStoresForTests(): void {
  rateBuckets.clear();
  inFlightMap.clear();
  completedMap.clear();
}
