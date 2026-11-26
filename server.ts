import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import {
  blockSensitiveFilesMiddleware,
  cleanErrorMiddleware,
  createFailureLockoutTracker,
  createIpRateLimiter,
  deepSanitizeMiddleware,
  issueSessionToken,
  securityHeadersMiddleware,
  verifySessionToken,
} from './server/security.ts';
import {
  renderRobotsTxt,
  renderRouteSeoHtml,
  renderSitemapXml,
} from './server/seoHtml.ts';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

interface InquirySubmission {
  id: string;
  role: string;
  when: string;
  fault: string;
  medicalCare: string;
  care: string[];
  represented: string;
  currentAttorneyName: string;
  representedReason: string;
  stateArea: string;
  language: string;
  name: string;
  phone: string;
  email: string;
  permission: boolean;
  details?: Record<string, unknown>;
  documents?: Record<string, string[]>;
  submittedAt: string;
}

const recentInquiries: InquirySubmission[] = [];

const ROLE_NORMALIZE: Record<string, string> = {
  driver: 'Driver',
  passenger: 'Passenger',
  pedestrian: 'Pedestrian',
};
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
const DEFAULT_NOTIFICATION_EMAIL = 'usmandevvhub@gmail.com';

async function sendServerResendNotification(
  subject: string,
  textBody: string,
  replyTo?: string
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const configuredTo = process.env.NOTIFICATION_EMAIL?.trim();
  const toEmail =
    configuredTo && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(configuredTo)
      ? configuredTo
      : DEFAULT_NOTIFICATION_EMAIL;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || 'Evaluate My Injury <onboarding@resend.dev>';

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

async function startServer() {
  const app = express();

  // Server hardening: remove framework fingerprint & trust immediate proxy
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Global OWASP security headers & sensitive path protection
  app.use(securityHeadersMiddleware);
  app.use(blockSensitiveFilesMiddleware);

  // Strict payload size limits
  app.use(express.json({ limit: '8mb' }));
  app.use(express.urlencoded({ limit: '1mb', extended: false }));

  // Deep recursive anti-XSS & prototype pollution sanitization
  app.use(deepSanitizeMiddleware);

  const sessionRateLimiter = createIpRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 60,
    message: 'Too many requests. Please wait a few minutes and try again.',
  });

  const inquiryRateLimiter = createIpRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 25,
    message: 'Too many review submissions from this address. Please wait before trying again.',
  });

  const tokenAbuseLockout = createFailureLockoutTracker({
    windowMs: 15 * 60 * 1000,
    maxFailures: 5,
    lockoutMs: 15 * 60 * 1000,
  });

  // Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Issue tamper-proof 24h HMAC-SHA256 session token (no password required)
  app.get('/api/security/session', sessionRateLimiter, (_req: Request, res: Response) => {
    const clientId = `visitor_${crypto.randomBytes(12).toString('hex')}`;
    const issued = issueSessionToken(clientId);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      token: issued.token,
      expiresAt: issued.expiresAt,
    });
  });

  const verifyBearerSession = (req: Request, res: Response): boolean => {
    if (tokenAbuseLockout.checkLocked(req, res)) {
      return false;
    }

    const authHeader = req.headers.authorization;
    const bearerToken =
      typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : '';

    const session = verifySessionToken(bearerToken);
    if (!session) {
      tokenAbuseLockout.recordFailure(req);
      res.status(401).json({ error: 'Session verification required. Please refresh and try again.' });
      return false;
    }

    tokenAbuseLockout.clear(req);
    return true;
  };

  // Public case review inquiry endpoint protected by rate limiting, HMAC token, and validation
  app.post('/api/inquiries', inquiryRateLimiter, (req: Request, res: Response) => {
    if (!verifyBearerSession(req, res)) {
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const rawRole = typeof body.role === 'string' ? body.role.trim().toLowerCase() : '';
    const role = ROLE_NORMALIZE[rawRole] || '';
    const when = typeof body.when === 'string' ? body.when.trim().slice(0, 40) : '';
    const fault = typeof body.fault === 'string' ? body.fault.trim().slice(0, 180) : '';
    const care = Array.isArray(body.care)
      ? body.care.filter((c): c is string => typeof c === 'string').map((c) => c.trim().slice(0, 60)).slice(0, 12)
      : [];
    const medicalCare =
      typeof body.medicalCare === 'string'
        ? body.medicalCare.trim().slice(0, 180)
        : care.join(', ').slice(0, 180);
    const represented = typeof body.represented === 'string' ? body.represented.trim().slice(0, 30) : '';
    const currentAttorneyName =
      typeof body.currentAttorneyName === 'string' ? body.currentAttorneyName.trim().slice(0, 140) : '';
    const representedReason =
      typeof body.representedReason === 'string' ? body.representedReason.trim().slice(0, 240) : '';
    const stateRaw =
      typeof body.stateArea === 'string'
        ? body.stateArea.trim().slice(0, 60)
        : typeof body.state === 'string'
        ? body.state.trim().slice(0, 60)
        : '';
    const stateArea = stateRaw || 'Other';
    const languageRaw =
      typeof body.language === 'string'
        ? body.language.trim()
        : body.spanish === true
        ? 'Español'
        : 'English';
    const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim().slice(0, 40) : '';
    const email = typeof body.email === 'string' ? body.email.trim().slice(0, 160) : '';
    const permission = body.permission === true || body.ack === true;

    if (!role) {
      res.status(400).json({ error: 'Please select whether you were a driver, passenger, or pedestrian.' });
      return;
    }

    if (name.length < 2 || (!phone && !email)) {
      res.status(400).json({ error: 'Please provide your name and a phone number or email address.' });
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (!permission) {
      res.status(400).json({ error: 'Permission confirmation is required before submitting.' });
      return;
    }

    const referenceId = `EMI-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const entry: InquirySubmission = {
      id: referenceId,
      role,
      when,
      fault,
      medicalCare,
      care,
      represented,
      currentAttorneyName,
      representedReason,
      stateArea,
      language: ALLOWED_LANGUAGES.has(languageRaw) ? languageRaw : 'English',
      name,
      phone,
      email,
      permission,
      documents: {},
      submittedAt: new Date().toISOString(),
    };

    recentInquiries.push(entry);
    if (recentInquiries.length > 250) {
      recentInquiries.shift();
    }

    const summaryText = [
      'Evaluate My Injury — New Case Review',
      `Reference ID: ${entry.id}`,
      `Submitted At: ${entry.submittedAt}`,
      `Name: ${entry.name}`,
      `Phone: ${entry.phone || 'Not provided'}`,
      `Email: ${entry.email || 'Not provided'}`,
      `Language: ${entry.language}`,
      `State: ${entry.stateArea}`,
      `Role: ${entry.role}`,
      `When: ${entry.when || 'Not specified'}`,
      `Fault: ${entry.fault || 'Not specified'}`,
      `Medical Care: ${entry.medicalCare || 'Not specified'}`,
      `Currently Represented: ${entry.represented || 'Not specified'}`,
    ].join('\n');

    void sendServerResendNotification(
      `[Evaluate My Injury] New Case Review (${entry.id}) — ${entry.name}`,
      summaryText,
      entry.email
    );

    res.status(201).json({
      received: true,
      referenceId,
    });
  });

  // Optional follow-up details patch for an existing inquiry
  app.patch('/api/inquiries/:id', inquiryRateLimiter, (req: Request, res: Response) => {
    if (!verifyBearerSession(req, res)) {
      return;
    }

    const id = typeof req.params.id === 'string' ? req.params.id.trim().slice(0, 32) : '';
    const target = recentInquiries.find((entry) => entry.id === id);
    if (!target) {
      res.status(404).json({ error: 'Case review reference was not found.' });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const cleanArray = (val: unknown, max = 12): string[] =>
      Array.isArray(val)
        ? val.filter((x): x is string => typeof x === 'string').map((x) => x.trim().slice(0, 60)).slice(0, max)
        : [];
    const cleanStr = (val: unknown, max = 120): string =>
      typeof val === 'string' ? val.trim().slice(0, max) : '';

    target.details = {
      ...(target.details ?? {}),
      flags: cleanArray(body.flags),
      zip: cleanStr(body.zip, 10),
      knowsInsurer: cleanStr(body.knowsInsurer, 20),
      insurer: cleanStr(body.insurer, 120),
      umuim: cleanStr(body.umuim, 20),
      offer: cleanStr(body.offer, 20),
      injuries: cleanArray(body.injuries),
      mri: cleanStr(body.mri, 40),
      concerns: cleanArray(body.concerns),
      updatedAt: new Date().toISOString(),
    };

    const detailsText = [
      `Evaluate My Injury — Follow-up Details (${target.id})`,
      `Client: ${target.name} (${target.phone}${target.email ? ` / ${target.email}` : ''})`,
      `Circumstances: ${cleanArray(body.flags).join(', ') || 'None'}`,
      `Accident ZIP: ${cleanStr(body.zip, 10) || 'Not provided'}`,
      `Knows Other Insurer: ${cleanStr(body.knowsInsurer, 20) || 'Not specified'}`,
      `Insurer Name: ${cleanStr(body.insurer, 120) || 'Not provided'}`,
      `UM/UIM Coverage: ${cleanStr(body.umuim, 20) || 'Not specified'}`,
      `Settlement Offer: ${cleanStr(body.offer, 20) || 'Not specified'}`,
      `Injured Areas: ${cleanArray(body.injuries).join(', ') || 'None'}`,
      `MRI Report: ${cleanStr(body.mri, 40) || 'Not specified'}`,
      `Second Opinion Concerns: ${cleanArray(body.concerns).join(', ') || 'None'}`,
    ].join('\n');

    void sendServerResendNotification(
      `[Evaluate My Injury] Case Details Updated (${target.id}) — ${target.name}`,
      detailsText,
      target.email
    );

    res.json({ ok: true, referenceId: target.id });
  });

  // Secure document metadata attachment for an existing inquiry
  app.post('/api/inquiries/:id/documents', inquiryRateLimiter, (req: Request, res: Response) => {
    if (!verifyBearerSession(req, res)) {
      return;
    }

    const id = typeof req.params.id === 'string' ? req.params.id.trim().slice(0, 32) : '';
    const target = recentInquiries.find((entry) => entry.id === id);
    if (!target) {
      res.status(404).json({ error: 'Case review reference was not found.' });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const docType = typeof body.docType === 'string' ? body.docType.trim() : '';
    const fileName = typeof body.fileName === 'string' ? body.fileName.trim().slice(0, 180) : '';
    const fileSize = typeof body.fileSize === 'number' ? body.fileSize : 0;

    if (!ALLOWED_DOC_TYPES.has(docType) || !fileName) {
      res.status(400).json({ error: 'Valid document type and file name are required.' });
      return;
    }

    if (/\.(dcm|dicom|zip|iso)$/i.test(fileName)) {
      res.status(400).json({ error: 'Imaging archive files are not needed. Please send the written MRI report.' });
      return;
    }

    if (fileSize > 25 * 1024 * 1024) {
      res.status(400).json({ error: 'File exceeds the 25 MB limit.' });
      return;
    }

    target.documents = target.documents ?? {};
    const list = target.documents[docType] ?? [];
    if (!list.includes(fileName) && list.length < 15) {
      list.push(fileName);
    }
    target.documents[docType] = list;

    res.status(201).json({ ok: true, documents: target.documents });
  });

  // Dynamic robots.txt and sitemap.xml matching runtime origin
  app.get('/robots.txt', (req: Request, res: Response) => {
    const origin = process.env.APP_URL?.trim() || `${req.protocol}://${req.get('host')}`;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(renderRobotsTxt(origin));
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const origin = process.env.APP_URL?.trim() || `${req.protocol}://${req.get('host')}`;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(renderSitemapXml(origin));
  });

  // Unknown API routes return clean JSON 404
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Requested endpoint was not found.' });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { dotfiles: 'deny', index: false }));
    app.get('*', (req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        const template = fs.readFileSync(indexHtml, 'utf8');
        const origin = process.env.APP_URL?.trim() || `${req.protocol}://${req.get('host')}`;
        const enriched = renderRouteSeoHtml(
          template,
          req.path,
          origin,
          process.env.GSC_VERIFICATION || process.env.VITE_GSC_VERIFICATION
        );
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        res.send(enriched);
      } else {
        res.status(404).json({ error: 'Application bundle not found.' });
      }
    });
  }

  app.use(cleanErrorMiddleware);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(() => {
  console.error('Server failed to start.');
  process.exit(1);
});
