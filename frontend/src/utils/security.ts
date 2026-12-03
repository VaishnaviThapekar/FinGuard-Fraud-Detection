/**
 * Safe JSON parser utility for persistent client storage.
 */
export function safeParseJSON<T>(str: string | null, fallback: T): T {
  if (!str) return fallback;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

export const DEFAULT_WEBHOOK_SECRET = 'finguard_webhook_secret_dev';

/**
 * Computes an HMAC-SHA256 digest (`sha256=<hex>`) matching notification-service verification.
 */
export async function computeHmacSha256(
  payload: string,
  secret: string = DEFAULT_WEBHOOK_SECRET
): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoder = new TextEncoder();
    const key = await window.crypto.subtle.importKey(
      'raw',
      encoder.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    const sigBuffer = await window.crypto.subtle.sign('HMAC', key, encoder.encode(payload));
    const hashHex = Array.from(new Uint8Array(sigBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    return `sha256=${hashHex}`;
  }
  return 'sha256=unavailable_in_non_secure_context';
}
