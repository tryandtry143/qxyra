import crypto from 'crypto';
import { ADMIN_COOKIE_NAME, getSessionSecret } from '@/lib/token-utils';

export { ADMIN_COOKIE_NAME };

export interface AdminSessionPayload {
  email: string;
  role: string;
  exp: number;
  iat?: number;
}

// Brute-force rate limiter (5 failed attempts -> 15-minute lockout)
interface AttemptRecord {
  count: number;
  firstAttempt: number;
  lockedUntil?: number;
}

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes
const loginAttempts = new Map<string, AttemptRecord>();

// Optional runtime custom password override (requires initial env auth)
let dynamicCustomPassword: { email: string; passwordHash: string } | null = null;

function hashWithSecret(value: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(value).digest('hex');
}

function timingSafeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    // Compare against itself to avoid leaking length timing trivially
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Returns true only when ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET (>= 32 chars)
 * are configured in server environment variables / Cloudflare Secrets.
 */
export function isAdminAuthConfigured(): boolean {
  const secret = getSessionSecret();
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  const envEmail = process.env.ADMIN_EMAIL?.trim();
  return Boolean(secret && envPass && envPass.length >= 10 && envEmail);
}

/**
 * Check brute-force rate limit for client IP
 */
export function checkRateLimit(identifier: string): {
  allowed: boolean;
  remaining: number;
  lockedUntil?: number;
} {
  const now = Date.now();
  const record = loginAttempts.get(identifier);

  if (!record) {
    return { allowed: true, remaining: MAX_ATTEMPTS };
  }

  if (record.lockedUntil && record.lockedUntil > now) {
    return { allowed: false, remaining: 0, lockedUntil: record.lockedUntil };
  }

  if (now - record.firstAttempt > WINDOW_MS || (record.lockedUntil && record.lockedUntil <= now)) {
    loginAttempts.delete(identifier);
    return { allowed: true, remaining: MAX_ATTEMPTS };
  }

  const remaining = Math.max(0, MAX_ATTEMPTS - record.count);
  return { allowed: remaining > 0, remaining };
}

/**
 * Record a failed login attempt and activate 15-minute lockout after 5 failures
 */
export function recordFailedAttempt(identifier: string): {
  remaining: number;
  isLocked: boolean;
  lockMinutes: number;
} {
  const now = Date.now();
  const existing = loginAttempts.get(identifier);

  if (!existing || now - existing.firstAttempt > WINDOW_MS) {
    loginAttempts.set(identifier, { count: 1, firstAttempt: now });
    return { remaining: MAX_ATTEMPTS - 1, isLocked: false, lockMinutes: 0 };
  }

  const nextCount = existing.count + 1;
  if (nextCount >= MAX_ATTEMPTS) {
    const lockedUntil = now + LOCKOUT_MS;
    loginAttempts.set(identifier, {
      count: nextCount,
      firstAttempt: existing.firstAttempt,
      lockedUntil,
    });
    return { remaining: 0, isLocked: true, lockMinutes: Math.ceil(LOCKOUT_MS / 60000) };
  }

  loginAttempts.set(identifier, {
    count: nextCount,
    firstAttempt: existing.firstAttempt,
  });
  return { remaining: MAX_ATTEMPTS - nextCount, isLocked: false, lockMinutes: 0 };
}

/**
 * Reset rate limit on successful authentication
 */
export function clearRateLimit(identifier: string) {
  loginAttempts.delete(identifier);
}

/**
 * Update the Master Administrator password in runtime memory
 */
export function setCustomAdminPassword(email: string, newPassword: string) {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error('ADMIN_SESSION_SECRET is not configured');
  }
  dynamicCustomPassword = {
    email: email.trim().toLowerCase(),
    passwordHash: hashWithSecret(newPassword, secret),
  };
}

/**
 * Strictly verify administrator credentials against server environment secrets only.
 * Fails closed if environment secrets are not configured (zero hardcoded passwords).
 */
export function verifyServerCredentials(email: string, password: string): boolean {
  const secret = getSessionSecret();
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  const envEmailRaw = process.env.ADMIN_EMAIL?.trim();

  if (!secret || !envPass || !envEmailRaw) {
    return false;
  }

  const cleanEmail = email.trim().toLowerCase();
  const cleanPass = password.trim();

  // Support comma-separated authorized admin emails via ADMIN_EMAIL
  const allowedEmails = envEmailRaw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  if (!allowedEmails.includes(cleanEmail)) {
    return false;
  }

  if (dynamicCustomPassword && dynamicCustomPassword.email === cleanEmail) {
    const incomingHash = hashWithSecret(cleanPass, secret);
    return timingSafeCompare(incomingHash, dynamicCustomPassword.passwordHash);
  }

  const expectedHash = hashWithSecret(envPass, secret);
  const incomingHash = hashWithSecret(cleanPass, secret);
  return timingSafeCompare(incomingHash, expectedHash);
}

/**
 * Sign session token using HMAC-SHA256 (fails closed if secret missing)
 */
export function signSessionToken(email: string): string {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error('ADMIN_SESSION_SECRET is not configured');
  }

  const now = Date.now();
  const payload: AdminSessionPayload = {
    email: email.trim().toLowerCase(),
    role: 'OWNER_ADMIN',
    iat: now,
    exp: now + 7 * 24 * 60 * 60 * 1000, // 7 days
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');

  return `${payloadB64}.${signature}`;
}

/**
 * Verify session token using timing-safe HMAC-SHA256 comparison
 */
export function verifySessionToken(token: string | undefined): AdminSessionPayload | null {
  if (!token || !token.includes('.')) return null;

  const secret = getSessionSecret();
  if (!secret) return null;

  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [payloadB64, signatureB64] = parts;
    if (!payloadB64 || !signatureB64) return null;

    const expectedSig = crypto.createHmac('sha256', secret).update(payloadB64).digest('base64url');

    const sigA = Buffer.from(signatureB64);
    const sigB = Buffer.from(expectedSig);
    if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
      return null;
    }

    const json = Buffer.from(payloadB64, 'base64url').toString('utf8');
    const payload = JSON.parse(json) as AdminSessionPayload;

    if (!payload.exp || payload.exp < Date.now()) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}
