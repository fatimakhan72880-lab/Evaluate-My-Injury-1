import {
  renderRobotsTxt,
  renderRouteSeoHtml,
  renderSitemapXml,
} from './server/seoHtml.ts';
import { ROUTE_SEO_MAP, normalizePathname } from './src/data/seoConfig.ts';

interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS: AssetsBinding;
  SESSION_SECRET?: string;
  GSC_VERIFICATION?: string;
  SITE_URL?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  NOTIFICATION_EMAIL?: string;
}

interface SessionTokenPayload {
  sub: string;
  iat: number;
  exp: number;
  nonce: string;
}

interface RateBucket {
  count: number;
  resetAt: number;
}

interface LockoutRecord {
  failures: number;
  windowResetAt: number;
  lockedUntil: number;
}

const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_BODY_BYTES = 1024 * 1024; // 1 MB
const MAX_SANITIZE_DEPTH = 12;

const DEFAULT_NOTIFICATION_EMAIL = 'usmandevvhub@gmail.com';

const ROLE_NORMALIZE: Record<string, string> = {
  driver: 'Driver',
  passenger: 'Passenger',
  pedestrian: 'Pedestrian',
};
const ALLOWED_STATES = new Set([
  'New Jersey',
  'New York',
  'Pennsylvania',
  'Connecticut',
  'Maryland',
  'Virginia',
  'Other',
]);
const ALLOWED_LANGUAGES = new Set(['English', 'Español', 'Other']);
const ALLOWED_DOC_TYPES = new Set([
  'police',
  'photos',
  'insurance',
  'decpage',
  'mri',
  'medical',
  'surgery',
  'procedures',
  'offers',
  'attorney',
]);
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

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

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

// Ephemeral per-isolate fallback secret when SESSION_SECRET is not configured
let ephemeralSecretBytes: Uint8Array | null = null;
const sessionRateBuckets = new Map<string, RateBucket>();
const inquiryRateBuckets = new Map<string, RateBucket>();
const lockoutRecords = new Map<string, LockoutRecord>();

function getSecurityHeaders(): Record<string, string> {
  return {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Permitted-Cross-Domain-Policies': 'none',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  };
}

function jsonResponse(
  body: unknown,
  status = 200,
  extraHeaders?: Record<string, string>
): Response {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    ...getSecurityHeaders(),
    ...extraHeaders,
  });
  return new Response(JSON.stringify(body), { status, headers });
}

function toHex(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i < bytes.length; i += 1) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(input: string): Uint8Array<ArrayBuffer> {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  const padded = normalized + '='.repeat(padLen);
  const binary = atob(padded);
  const out = new Uint8Array(new ArrayBuffer(binary.length));
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

async function getHmacKey(env: Env): Promise<CryptoKey> {
  const configured = env.SESSION_SECRET?.trim();
  let rawKey: ArrayBuffer;

  if (configured && configured.length >= 32) {
    const digest = await crypto.subtle.digest('SHA-512', textEncoder.encode(configured));
    rawKey = digest.slice(0, 48);
  } else {
    if (!ephemeralSecretBytes) {
      const random = new Uint8Array(48);
      crypto.getRandomValues(random);
      ephemeralSecretBytes = random;
    }
    rawKey = new Uint8Array(ephemeralSecretBytes).buffer;
  }

  return crypto.subtle.importKey(
    'raw',
    rawKey,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

async function issueSessionToken(
  env: Env,
  subjectId: string
): Promise<{ token: string; expiresAt: number }> {
  const now = Date.now();
  const expiresAt = now + SESSION_TTL_MS;
  const nonceBytes = new Uint8Array(16);
  crypto.getRandomValues(nonceBytes);

  const payload: SessionTokenPayload = {
    sub: subjectId,
    iat: now,
    exp: expiresAt,
    nonce: toHex(nonceBytes),
  };

  const encodedPayload = toBase64Url(textEncoder.encode(JSON.stringify(payload)));
  const key = await getHmacKey(env);
  const signatureBuffer = await crypto.subtle.sign(
    'HMAC',
    key,
    textEncoder.encode(encodedPayload)
  );
  const encodedSig = toBase64Url(new Uint8Array(signatureBuffer));

  return {
    token: `${encodedPayload}.${encodedSig}`,
    expiresAt,
  };
}

async function verifySessionToken(
  env: Env,
  token: string
): Promise<SessionTokenPayload | null> {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encodedPayload, encodedSig] = parts;
  if (!encodedPayload || !encodedSig) return null;

  try {
    const key = await getHmacKey(env);
    const sigBytes = fromBase64Url(encodedSig);
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes,
      textEncoder.encode(encodedPayload)
    );
    if (!valid) return null;

    const decodedBytes = fromBase64Url(encodedPayload);
    const decoded = JSON.parse(textDecoder.decode(decodedBytes)) as unknown;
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

function getClientIp(request: Request): string {
  const cfIp = request.headers.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp;
  const forwarded = request.headers.get('x-forwarded-for')?.trim();
  if (forwarded) return forwarded.split(',')[0].trim();
  return 'unknown';
}

function checkRateLimit(
  buckets: Map<string, RateBucket>,
  ip: string,
  windowMs: number,
  maxRequests: number
): number | null {
  const now = Date.now();
  if (buckets.size > 5000) {
    for (const [key, bucket] of buckets.entries()) {
      if (now >= bucket.resetAt) buckets.delete(key);
    }
  }

  const existing = buckets.get(ip);
  if (!existing || now >= existing.resetAt) {
    buckets.set(ip, { count: 1, resetAt: now + windowMs });
    return null;
  }

  existing.count += 1;
  if (existing.count > maxRequests) {
    return Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  }
  return null;
}

function checkLockout(ip: string): number | null {
  const rec = lockoutRecords.get(ip);
  const now = Date.now();
  if (rec && now < rec.lockedUntil) {
    return Math.max(1, Math.ceil((rec.lockedUntil - now) / 1000));
  }
  return null;
}

function recordAuthFailure(ip: string): void {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const lockoutMs = 15 * 60 * 1000;
  const maxFailures = 5;

  const rec = lockoutRecords.get(ip);
  if (!rec || now >= rec.windowResetAt) {
    lockoutRecords.set(ip, {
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
}

function sanitizeString(value: string): string {
  return value
    .replace(/\0/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<\/?script\b[^>]*>/gi, '')
    .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '')
    .replace(/<\/?iframe\b[^>]*>/gi, '')
    .replace(/\b(?:javascript|vbscript|data\s*:\s*text\/html)\s*:/gi, '')
    .replace(/\bon[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
}

function sanitizeInputValue(value: unknown, depth = 0): unknown {
  if (depth > MAX_SANITIZE_DEPTH) return null;
  if (typeof value === 'string') return sanitizeString(value);
  if (typeof value === 'number' || typeof value === 'boolean' || value === null) return value;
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

function isBlockedPath(pathname: string): boolean {
  let decodedPath = pathname;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    return true;
  }
  if (decodedPath.includes('\0')) return true;

  const segments = decodedPath
    .toLowerCase()
    .split('/')
    .filter((seg) => seg.length > 0 && seg !== '.');

  if (segments.some((seg) => seg === '..')) return true;
  if (segments.length > 0 && BLOCKED_ROOT_DIRS.has(segments[0])) return true;

  for (const segment of segments) {
    if (
      BLOCKED_FILES.has(segment) ||
      segment.startsWith('.env') ||
      segment.startsWith('.git')
    ) {
      return true;
    }
  }
  return false;
}

async function sendWorkerResendNotification(
  env: Env,
  subject: string,
  textBody: string,
  replyTo?: string
): Promise<boolean> {
  const apiKey = env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const configuredTo = env.NOTIFICATION_EMAIL?.trim();
  const toEmail =
    configuredTo && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(configuredTo)
      ? configuredTo
      : DEFAULT_NOTIFICATION_EMAIL;
  const fromEmail =
    env.RESEND_FROM_EMAIL?.trim() || 'Evaluate My Injury <onboarding@resend.dev>';

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: replyTo && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(replyTo) ? replyTo : undefined,
        subject,
        text: textBody,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;

    if (isBlockedPath(pathname)) {
      return jsonResponse({ error: 'Forbidden.' }, 403);
    }

    if (pathname === '/api/health' && request.method === 'GET') {
      return jsonResponse({ ok: true });
    }

    if (pathname === '/api/security/session' && request.method === 'GET') {
      const ip = getClientIp(request);
      const retryAfter = checkRateLimit(sessionRateBuckets, ip, 15 * 60 * 1000, 60);
      if (retryAfter !== null) {
        return jsonResponse(
          { error: 'Too many requests. Please wait a few minutes and try again.' },
          429,
          { 'Retry-After': String(retryAfter) }
        );
      }

      const idBytes = new Uint8Array(12);
      crypto.getRandomValues(idBytes);
      const clientId = `visitor_${toHex(idBytes)}`;
      const issued = await issueSessionToken(env, clientId);

      return jsonResponse(
        {
          token: issued.token,
          expiresAt: issued.expiresAt,
        },
        200,
        { 'Cache-Control': 'no-store' }
      );
    }

    if (pathname === '/api/inquiries' && request.method === 'POST') {
      const ip = getClientIp(request);
      const retryAfter = checkRateLimit(inquiryRateBuckets, ip, 15 * 60 * 1000, 10);
      if (retryAfter !== null) {
        return jsonResponse(
          {
            error:
              'Too many review submissions from this address. Please wait before trying again.',
          },
          429,
          { 'Retry-After': String(retryAfter) }
        );
      }

      const lockedFor = checkLockout(ip);
      if (lockedFor !== null) {
        return jsonResponse(
          { error: 'Too many invalid requests. Please wait before trying again.' },
          429,
          { 'Retry-After': String(lockedFor) }
        );
      }

      const authHeader = request.headers.get('authorization') || '';
      const bearerToken = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : '';

      const session = await verifySessionToken(env, bearerToken);
      if (!session) {
        recordAuthFailure(ip);
        return jsonResponse(
          { error: 'Session verification required. Please refresh and try again.' },
          401
        );
      }

      lockoutRecords.delete(ip);

      const contentLengthHeader = request.headers.get('content-length');
      if (contentLengthHeader && Number(contentLengthHeader) > MAX_BODY_BYTES) {
        return jsonResponse(
          { error: 'Request payload exceeds the allowed size limit.' },
          413
        );
      }

      let rawText = '';
      try {
        rawText = await request.text();
      } catch {
        return jsonResponse({ error: 'Invalid request payload format.' }, 400);
      }

      if (textEncoder.encode(rawText).byteLength > MAX_BODY_BYTES) {
        return jsonResponse(
          { error: 'Request payload exceeds the allowed size limit.' },
          413
        );
      }

      let parsedBody: unknown;
      try {
        parsedBody = JSON.parse(rawText);
      } catch {
        return jsonResponse({ error: 'Invalid request payload format.' }, 400);
      }

      const sanitized = sanitizeInputValue(parsedBody);
      const body =
        sanitized && typeof sanitized === 'object' && !Array.isArray(sanitized)
          ? (sanitized as Record<string, unknown>)
          : {};

      const rawRole = typeof body.role === 'string' ? body.role.trim().toLowerCase() : '';
      const role = ROLE_NORMALIZE[rawRole] || '';
      const when = typeof body.when === 'string' ? body.when.trim().slice(0, 40) : '';
      const fault = typeof body.fault === 'string' ? body.fault.trim().slice(0, 180) : '';
      const care = Array.isArray(body.care)
        ? body.care
            .filter((c): c is string => typeof c === 'string')
            .map((c) => c.trim().slice(0, 60))
            .slice(0, 12)
        : [];
      const medicalCare =
        typeof body.medicalCare === 'string'
          ? body.medicalCare.trim().slice(0, 180)
          : care.join(', ').slice(0, 180);
      const represented =
        typeof body.represented === 'string' ? body.represented.trim().slice(0, 40) : '';
      const stateArea =
        typeof body.stateArea === 'string' ? body.stateArea.trim().slice(0, 60) : 'New Jersey';
      const language =
        typeof body.language === 'string' ? body.language.trim() : 'English';
      const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
      const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 40) : '';
      const email = typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
      const permission = body.permission === true;

      if (!role) {
        return jsonResponse(
          { error: 'Please select whether you were a driver, passenger, or pedestrian.' },
          400
        );
      }

      if (name.length < 2 || (!phone && !email)) {
        return jsonResponse(
          { error: 'Please provide your name and a phone number or email address.' },
          400
        );
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
      }

      if (!permission) {
        return jsonResponse(
          { error: 'Permission confirmation is required before submitting.' },
          400
        );
      }

      const refBytes = new Uint8Array(4);
      crypto.getRandomValues(refBytes);
      const referenceId = `EMI-${toHex(refBytes).toUpperCase()}`;

      void ALLOWED_STATES.has(stateArea);
      void ALLOWED_LANGUAGES.has(language);

      const summaryText = [
        'Evaluate My Injury — New Case Review',
        `Reference ID: ${referenceId}`,
        `Submitted At: ${new Date().toISOString()}`,
        `Name: ${name}`,
        `Phone: ${phone || 'Not provided'}`,
        `Email: ${email || 'Not provided'}`,
        `Language: ${language}`,
        `State: ${stateArea}`,
        `Role: ${role}`,
        `When: ${when || 'Not specified'}`,
        `Fault: ${fault || 'Not specified'}`,
        `Medical Care: ${medicalCare || 'Not specified'}`,
        `Currently Represented: ${represented || 'Not specified'}`,
      ].join('\n');

      await sendWorkerResendNotification(
        env,
        `[Evaluate My Injury] New Case Review (${referenceId}) — ${name}`,
        summaryText,
        email
      );

      return jsonResponse(
        {
          received: true,
          referenceId,
        },
        201
      );
    }

    const patchMatch = pathname.match(/^\/api\/inquiries\/([A-Za-z0-9-]+)$/);
    if (patchMatch && request.method === 'PATCH') {
      const ip = getClientIp(request);
      const retryAfter = checkRateLimit(inquiryRateBuckets, ip, 15 * 60 * 1000, 20);
      if (retryAfter !== null) {
        return jsonResponse(
          { error: 'Too many requests. Please wait before trying again.' },
          429,
          { 'Retry-After': String(retryAfter) }
        );
      }

      const authHeader = request.headers.get('authorization') || '';
      const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
      const session = await verifySessionToken(env, bearerToken);
      if (!session) {
        recordAuthFailure(ip);
        return jsonResponse(
          { error: 'Session verification required. Please refresh and try again.' },
          401
        );
      }

      const referenceId = patchMatch[1].slice(0, 32);
      let parsedBody: unknown;
      try {
        parsedBody = JSON.parse(await request.text());
      } catch {
        return jsonResponse({ error: 'Invalid request payload format.' }, 400);
      }

      const sanitized = sanitizeInputValue(parsedBody);
      const body =
        sanitized && typeof sanitized === 'object' && !Array.isArray(sanitized)
          ? (sanitized as Record<string, unknown>)
          : {};

      const cleanList = (val: unknown) =>
        Array.isArray(val)
          ? val
              .filter((x): x is string => typeof x === 'string')
              .map((x) => x.trim().slice(0, 60))
              .slice(0, 12)
              .join(', ')
          : '';
      const cleanStr = (val: unknown, max = 120) =>
        typeof val === 'string' ? val.trim().slice(0, max) : '';

      const detailsLines = [
        `Evaluate My Injury — Follow-up Details (${referenceId})`,
        `Circumstances: ${cleanList(body.flags) || 'None'}`,
        `Accident ZIP: ${cleanStr(body.zip, 10) || 'Not provided'}`,
        `Knows Other Insurer: ${cleanStr(body.knowsInsurer, 20) || 'Not specified'}`,
        `Insurer Name: ${cleanStr(body.insurer, 120) || 'Not provided'}`,
        `UM/UIM Coverage: ${cleanStr(body.umuim, 20) || 'Not specified'}`,
        `Settlement Offer: ${cleanStr(body.offer, 20) || 'Not specified'}`,
        `Injured Areas: ${cleanList(body.injuries) || 'None'}`,
        `MRI Report: ${cleanStr(body.mri, 40) || 'Not specified'}`,
        `Second Opinion Concerns: ${cleanList(body.concerns) || 'None'}`,
      ].join('\n');

      await sendWorkerResendNotification(
        env,
        `[Evaluate My Injury] Case Details Updated (${referenceId})`,
        detailsLines
      );

      return jsonResponse({ ok: true, referenceId });
    }

    const docMatch = pathname.match(/^\/api\/inquiries\/([A-Za-z0-9-]+)\/documents$/);
    if (docMatch && request.method === 'POST') {
      const ip = getClientIp(request);
      const retryAfter = checkRateLimit(inquiryRateBuckets, ip, 15 * 60 * 1000, 30);
      if (retryAfter !== null) {
        return jsonResponse(
          { error: 'Too many requests. Please wait before trying again.' },
          429,
          { 'Retry-After': String(retryAfter) }
        );
      }

      const authHeader = request.headers.get('authorization') || '';
      const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
      const session = await verifySessionToken(env, bearerToken);
      if (!session) {
        recordAuthFailure(ip);
        return jsonResponse(
          { error: 'Session verification required. Please refresh and try again.' },
          401
        );
      }

      let parsedBody: unknown;
      try {
        parsedBody = JSON.parse(await request.text());
      } catch {
        return jsonResponse({ error: 'Invalid request payload format.' }, 400);
      }

      const sanitized = sanitizeInputValue(parsedBody);
      const body =
        sanitized && typeof sanitized === 'object' && !Array.isArray(sanitized)
          ? (sanitized as Record<string, unknown>)
          : {};

      const docType = typeof body.docType === 'string' ? body.docType.trim() : '';
      const fileName = typeof body.fileName === 'string' ? body.fileName.trim().slice(0, 180) : '';
      const fileSize = typeof body.fileSize === 'number' ? body.fileSize : 0;

      if (!ALLOWED_DOC_TYPES.has(docType) || !fileName) {
        return jsonResponse({ error: 'Valid document type and file name are required.' }, 400);
      }
      if (/\.(dcm|dicom|zip|iso)$/i.test(fileName)) {
        return jsonResponse(
          { error: 'Imaging archive files are not needed. Please send the written MRI report.' },
          400
        );
      }
      if (fileSize > 25 * 1024 * 1024) {
        return jsonResponse({ error: 'File exceeds the 25 MB limit.' }, 400);
      }

      return jsonResponse({ ok: true, docType, fileName }, 201);
    }

    if (pathname === '/robots.txt' && request.method === 'GET') {
      const siteOrigin = env.SITE_URL?.trim() || url.origin;
      return new Response(renderRobotsTxt(siteOrigin), {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
          ...getSecurityHeaders(),
        },
      });
    }

    if (pathname === '/sitemap.xml' && request.method === 'GET') {
      const siteOrigin = env.SITE_URL?.trim() || url.origin;
      return new Response(renderSitemapXml(siteOrigin), {
        status: 200,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
          ...getSecurityHeaders(),
        },
      });
    }

    if (pathname.startsWith('/api/')) {
      return jsonResponse({ error: 'Requested endpoint was not found.' }, 404);
    }

    const normalizedPath = normalizePathname(pathname);
    if (request.method === 'GET' && normalizedPath in ROUTE_SEO_MAP) {
      const assetResponse = await env.ASSETS.fetch(
        new Request(new URL('/', url.origin), { method: 'GET' })
      );
      const contentType = assetResponse.headers.get('content-type') || '';
      if (assetResponse.ok && contentType.includes('text/html')) {
        const html = await assetResponse.text();
        const siteOrigin = env.SITE_URL?.trim() || url.origin;
        const enriched = renderRouteSeoHtml(
          html,
          normalizedPath,
          siteOrigin,
          env.GSC_VERIFICATION
        );
        const headers = new Headers(assetResponse.headers);
        headers.delete('etag');
        headers.set('Content-Type', 'text/html; charset=utf-8');
        headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
        for (const [k, v] of Object.entries(getSecurityHeaders())) {
          headers.set(k, v);
        }
        return new Response(enriched, { status: 200, headers });
      }
      return assetResponse;
    }

    return env.ASSETS.fetch(request);
  },
};
