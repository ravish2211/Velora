import 'server-only';
import type { NextRequest } from 'next/server';

export const MAX_JSON_BODY_BYTES = 10 * 1024; // 10 KB

export type BoundedJsonResult<T = Record<string, unknown>> =
  | { ok: true; data: T }
  | { ok: false; status: 400 | 413 | 415; code: string; message: string };

/**
 * Incrementally reads a Web Request body up to maxBytes without buffering oversized payloads.
 */
export async function readBoundedJson(
  request: NextRequest,
  maxBytes: number = MAX_JSON_BODY_BYTES
): Promise<BoundedJsonResult> {
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return {
      ok: false,
      status: 415,
      code: 'UNSUPPORTED_MEDIA_TYPE',
      message: 'Content-Type must be application/json.',
    };
  }

  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const parsedLength = Number(contentLengthHeader);
    if (Number.isFinite(parsedLength) && parsedLength > maxBytes) {
      return {
        ok: false,
        status: 413,
        code: 'PAYLOAD_TOO_LARGE',
        message: 'Request payload exceeds the 10 KB limit.',
      };
    }
  }

  const body = request.body;
  if (!body) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_JSON',
      message: 'Request body is required.',
    };
  }

  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          await reader.cancel();
          return {
            ok: false,
            status: 413,
            code: 'PAYLOAD_TOO_LARGE',
            message: 'Request payload exceeds the 10 KB limit.',
          };
        }
        chunks.push(value);
      }
    }
  } catch {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_JSON',
      message: 'Unable to read request payload.',
    };
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  const text = new TextDecoder('utf-8', { fatal: false }).decode(combined).trim();
  if (!text) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_JSON',
      message: 'Empty JSON body.',
    };
  }

  try {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {
        ok: false,
        status: 400,
        code: 'INVALID_JSON',
        message: 'JSON body must be an object.',
      };
    }
    return { ok: true, data: parsed as Record<string, unknown> };
  } catch {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_JSON',
      message: 'Malformed JSON payload.',
    };
  }
}
