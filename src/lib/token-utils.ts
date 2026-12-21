// Universal Web Crypto HMAC and token verification (100% Edge runtime compatible)

export const ADMIN_COOKIE_NAME = 'qxyra_admin_token';

export function getSessionSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (secret && secret.length >= 32) {
    return secret;
  }
  return null;
}

function toBase64Url(buffer: ArrayBuffer | Uint8Array): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(buffer as Uint8Array).toString('base64url');
  }
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function fromBase64Url(str: string): string {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(str, 'base64url').toString('utf8');
  }
  str = str.replace(/-/g, '+').replace(/_/g, '/');
  while (str.length % 4) {
    str += '=';
  }
  return atob(str);
}

function timingSafeEqualString(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Sign session token in Edge runtime (fails closed if ADMIN_SESSION_SECRET is missing)
 */
export async function signSessionTokenEdge(email: string): Promise<string> {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error('ADMIN_SESSION_SECRET is not configured');
  }

  const webCrypto = typeof globalThis !== 'undefined' && globalThis.crypto ? globalThis.crypto : null;
  if (!webCrypto?.subtle) {
    throw new Error('Web Crypto API unavailable');
  }

  const now = Date.now();
  const payload = {
    email: email.trim().toLowerCase(),
    role: 'OWNER_ADMIN',
    iat: now,
    exp: now + 7 * 24 * 60 * 60 * 1000, // 7 days
  };

  const encoder = new TextEncoder();
  const payloadB64 = toBase64Url(encoder.encode(JSON.stringify(payload)));

  const key = await webCrypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuffer = await webCrypto.subtle.sign('HMAC', key, encoder.encode(payloadB64));
  const signature = toBase64Url(sigBuffer);
  return `${payloadB64}.${signature}`;
}

/**
 * Verify session token using Web Crypto HMAC SHA-256 (Used in Next.js middleware)
 */
export async function verifySessionTokenEdge(
  token: string | undefined
): Promise<{ email: string; role: string; exp: number } | null> {
  if (!token || !token.includes('.')) return null;

  const secret = getSessionSecret();
  if (!secret) return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, signatureB64] = parts;
  if (!payloadB64 || !signatureB64) return null;

  try {
    const encoder = new TextEncoder();
    const webCrypto = typeof globalThis !== 'undefined' && globalThis.crypto ? globalThis.crypto : null;
    if (!webCrypto?.subtle) return null;

    const key = await webCrypto.subtle.importKey(
      'raw',
      encoder.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );

    const sigBuffer = await webCrypto.subtle.sign('HMAC', key, encoder.encode(payloadB64));
    const expectedSig = toBase64Url(sigBuffer);

    if (!timingSafeEqualString(expectedSig, signatureB64)) {
      return null;
    }

    const json = fromBase64Url(payloadB64);
    const payload = JSON.parse(json);

    if (!payload.exp || payload.exp < Date.now()) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}
