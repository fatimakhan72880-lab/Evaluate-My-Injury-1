import crypto from 'node:crypto';
import path from 'node:path';
import type { NextFunction, Request, Response } from 'express';

// ---------------------------------------------------------------------------
// 1. Cryptographic Secrets & Timing-Safe Comparisons
// ---------------------------------------------------------------------------

const SESSION_SECRET: Buffer = (() => {
  const configured = process.env.SESSION_SECRET?.trim();
  if (configured && configured.length >= 32) {
    return crypto.createHash('sha512').update(configured).digest().subarray(0, 48);
  }
  return crypto.randomBytes(48);
})();

const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

/**
 * Constant-time string/buffer comparison using SHA-256 digests so lengths
 * never leak timing side-channels via crypto.timingSafeEqual.
 */
export function timingSafeCompare(a: string | Buffer, b: string | Buffer): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

// ---------------------------------------------------------------------------
// 2. Tamper-Proof HMAC-SHA256 Session Tokens (24h TTL + Nonce + timingSafeEqual)
// ---------------------------------------------------------------------------

export interface SessionTokenPayload {
  sub: string;
  iat: number;
  exp: number;
  nonce: string;
}

function toBase64Url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function fromBase64Url(input: string): Buffer {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  return Buffer.from(normalized + '='.repeat(padLen), 'base64');
}

export function issueSessionToken(subjectId: string): { token: string; expiresAt: number } {
  const now = Date.now();
  const expiresAt = now + SESSION_TTL_MS;
  const payload: SessionTokenPayload = {
    sub: subjectId,
    iat: now,
    exp: expiresAt,
    nonce: crypto.randomBytes(16).toString('hex'),
  };

  const encodedPayload = toBase64Url(JSON.stringify(payload));
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest();

  return {
    token: `${encodedPayload}.${toBase64Url(signature)}`,
    expiresAt,
  };
}

export function verifySessionToken(token: string): SessionTokenPayload | null {
  if (typeof token !== 'string' || !token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encodedPayload, encodedSig] = parts;
  if (!encodedPayload || !encodedSig) return null;

  try {
    const expectedSig = crypto
      .createHmac('sha256', SESSION_SECRET)
      .update(encodedPayload)
      .digest();
    const providedSig = fromBase64Url(encodedSig);

    if (providedSig.length !== expectedSig.length) return null;
    if (!crypto.timingSafeEqual(providedSig, expectedSig)) return null;

    const decoded = JSON.parse(fromBase64Url(encodedPayload).toString('utf8')) as unknown;
    if (!decoded || typeof decoded !== 'object') return null;

    const candidate = decoded as Partial<SessionTokenPayload>;
    if (
      typeof candidate.sub !== 'string' ||
      typeof candidate.iat !== 'number' ||
      typeof candidate.exp !== 'number' ||
      typeof candidate.nonce !== 'string' ||
      candidate.nonce.length < 16
    ) {
      return null;
    }

    const now = Date.now();
    if (now >= candidate.exp || candidate.iat > now + 60_000) {
      return null;
    }

    return candidate as SessionTokenPayload;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// 3. IP Rate Limiting & Abuse Lockout Protection
// ---------------------------------------------------------------------------

interface RateBucket {
  count: number;
  resetAt: number;
}

interface LockoutRecord {
  failures: number;
  windowResetAt: number;
  lockedUntil: number;
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

export function createIpRateLimiter(options: {
  windowMs: number;
  maxRequests: number;
  message: string;
}) {
  const buckets = new Map<string, RateBucket>();

  const cleanup = () => {
    const now = Date.now();
    for (const [key, bucket] of buckets.entries()) {
      if (now >= bucket.resetAt) buckets.delete(key);
    }
  };
  const interval = setInterval(cleanup, Math.max(options.windowMs, 60_000));
  interval.unref();

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = getClientIp(req);
    const now = Date.now();
    const existing = buckets.get(ip);

    if (!existing || now >= existing.resetAt) {
      buckets.set(ip, { count: 1, resetAt: now + options.windowMs });
      return next();
    }

    existing.count += 1;
    if (existing.count > options.maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      return res.status(429).json({
        error: options.message,
      });
    }

    return next();
  };
}

export function createFailureLockoutTracker(options?: {
  windowMs?: number;
  maxFailures?: number;
  lockoutMs?: number;
}) {
  const windowMs = options?.windowMs ?? 15 * 60 * 1000;
  const maxFailures = options?.maxFailures ?? 5;
  const lockoutMs = options?.lockoutMs ?? 15 * 60 * 1000;
  const records = new Map<string, LockoutRecord>();

  const interval = setInterval(() => {
    const now = Date.now();
    for (const [ip, rec] of records.entries()) {
      if (now >= rec.windowResetAt && now >= rec.lockedUntil) {
        records.delete(ip);
      }
    }
  }, 5 * 60 * 1000);
  interval.unref();

  return {
    checkLocked(req: Request, res: Response): boolean {
      const ip = getClientIp(req);
      const rec = records.get(ip);
      const now = Date.now();
      if (rec && now < rec.lockedUntil) {
        const retryAfterSec = Math.max(1, Math.ceil((rec.lockedUntil - now) / 1000));
        res.setHeader('Retry-After', String(retryAfterSec));
        res.status(429).json({
          error: 'Too many invalid requests. Please wait before trying again.',
        });
        return true;
      }
      return false;
    },
    recordFailure(req: Request): void {
      const ip = getClientIp(req);
      const now = Date.now();
      const rec = records.get(ip);
      if (!rec || now >= rec.windowResetAt) {
        records.set(ip, {
          failures: 1,
          windowResetAt: now + windowMs,
          lockedUntil: 0,
        });
        return;
      }
      rec.failures += 1;
      if (rec.failures >= maxFailures) {
        rec.lockedUntil = now + lockoutMs;
      }
    },
    clear(req: Request): void {
      records.delete(getClientIp(req));
    },
  };
}

// ---------------------------------------------------------------------------
// 4. Deep Recursive Input Sanitization (Anti-XSS & Prototype-Pollution Shield)
// ---------------------------------------------------------------------------

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_SANITIZE_DEPTH = 12;

export function sanitizeString(value: string): string {
  return value
    .replace(/\0/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<\/?script\b[^>]*>/gi, '')
    .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '')
    .replace(/<\/?iframe\b[^>]*>/gi, '')
    .replace(/\b(?:javascript|vbscript|data\s*:\s*text\/html)\s*:/gi, '')
    .replace(/\bon[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
}

export function sanitizeInputValue(value: unknown, depth = 0): unknown {
  if (depth > MAX_SANITIZE_DEPTH) {
    return null;
  }

  if (typeof value === 'string') {
    return sanitizeString(value);
  }

  if (typeof value === 'number' || typeof value === 'boolean' || value === null) {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => sanitizeInputValue(item, depth + 1));
  }

  if (typeof value === 'object') {
    const cleanObj: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      if (FORBIDDEN_KEYS.has(key) || FORBIDDEN_KEYS.has(key.toLowerCase())) {
        continue;
      }
      const cleanKey = sanitizeString(key);
      if (!cleanKey || FORBIDDEN_KEYS.has(cleanKey)) continue;
      cleanObj[cleanKey] = sanitizeInputValue(val, depth + 1);
    }
    return cleanObj;
  }

  return undefined;
}

export function deepSanitizeMiddleware(req: Request, _res: Response, next: NextFunction): void {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeInputValue(req.body);
  }
  if (req.query && typeof req.query === 'object') {
    const sanitizedQuery = sanitizeInputValue(req.query) as Record<string, unknown>;
    for (const key of Object.keys(req.query)) {
      if (FORBIDDEN_KEYS.has(key)) {
        delete (req.query as Record<string, unknown>)[key];
      }
    }
    Object.assign(req.query, sanitizedQuery);
  }
  next();
}

// ---------------------------------------------------------------------------
// 5. Sensitive File & Directory Blocking
// ---------------------------------------------------------------------------

const BLOCKED_ROOT_DIRS = new Set(['data', 'server']);

const BLOCKED_FILES = new Set([
  '.env',
  '.git',
  '.gitignore',
  '.dev.vars',
  'db.json',
  'server.ts',
  'server.js',
  'worker.ts',
  'wrangler.jsonc',
  'wrangler.toml',
  'package.json',
  'package-lock.json',
  'bun.lock',
  'tsconfig.json',
  'vite.config.ts',
  'metadata.json',
]);

export function blockSensitiveFilesMiddleware(req: Request, res: Response, next: NextFunction): void {
  let decodedPath = req.path;
  try {
    decodedPath = decodeURIComponent(req.path);
  } catch {
    res.status(400).json({ error: 'Malformed request path.' });
    return;
  }

  if (decodedPath.includes('\0')) {
    res.status(403).json({ error: 'Forbidden.' });
    return;
  }

  const normalized = path.posix.normalize(decodedPath).toLowerCase();
  const segments = normalized.split('/').filter(Boolean);

  if (segments.length > 0 && BLOCKED_ROOT_DIRS.has(segments[0])) {
    res.status(403).json({ error: 'Forbidden.' });
    return;
  }

  for (const segment of segments) {
    if (
      BLOCKED_FILES.has(segment) ||
      segment.startsWith('.env') ||
      segment.startsWith('.git')
    ) {
      res.status(403).json({ error: 'Forbidden.' });
      return;
    }
  }

  next();
}

// ---------------------------------------------------------------------------
// 6. OWASP HTTP Security Headers
// ---------------------------------------------------------------------------

export function securityHeadersMiddleware(_req: Request, res: Response, next: NextFunction): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
  res.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
  );
  next();
}

// ---------------------------------------------------------------------------
// 7. Clean Error Handling (Never Leak Stack Traces, Schemas, or Paths)
// ---------------------------------------------------------------------------

export function cleanErrorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction
): void {
  if (res.headersSent) {
    next(err);
    return;
  }

  if (err instanceof SyntaxError && 'status' in err && (err as { status?: number }).status === 400) {
    res.status(400).json({ error: 'Invalid request payload format.' });
    return;
  }

  if (typeof err === 'object' && err !== null && 'type' in err && (err as { type?: string }).type === 'entity.too.large') {
    res.status(413).json({ error: 'Request payload exceeds the allowed size limit.' });
    return;
  }

  res.status(500).json({ error: 'Unable to process your request right now. Please try again later.' });
}
