import emailjs from '@emailjs/browser';
import { SITE_EMAIL, SITE_PHONE_DISPLAY } from '../data/siteContent';

export const DEFAULT_NOTIFICATION_EMAIL = 'usmandevvhub@gmail.com';
const VALID_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface CaseNotificationDetailRow {
  label: string;
  value: string;
}

export interface CaseNotificationDocumentRow {
  label: string;
  files: string[];
}

export interface CaseReviewEmailPayload {
  submissionType: 'Initial Case Review' | 'Follow-up Details Update' | 'Document List Update';
  referenceId: string;
  submittedAt: string;
  name: string;
  phone: string;
  email: string;
  role: string;
  when: string;
  state: string;
  fault: string;
  care: string;
  represented: string;
  language: string;
  detailRows?: CaseNotificationDetailRow[];
  documentRows?: CaseNotificationDocumentRow[];
}

export interface EmailSendResult {
  sent: boolean;
  customerSent?: boolean;
  skipped?: boolean;
  error?: string;
}

function cleanEnvString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function getEmailJsConfig() {
  const serviceId = cleanEnvString(import.meta.env.VITE_EMAILJS_SERVICE_ID);
  const templateId = cleanEnvString(import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
  const autoReplyTemplateId = cleanEnvString(import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID);
  const publicKey = cleanEnvString(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  const configuredTo = cleanEnvString(import.meta.env.VITE_NOTIFICATION_EMAIL);
  const toEmail =
    configuredTo && VALID_EMAIL_RE.test(configuredTo)
      ? configuredTo
      : DEFAULT_NOTIFICATION_EMAIL;

  return {
    serviceId,
    templateId,
    autoReplyTemplateId,
    publicKey,
    toEmail,
    isConfigured: Boolean(serviceId && templateId && publicKey),
  };
}

export function isEmailJsConfigured(): boolean {
  return getEmailJsConfig().isConfigured;
}

function formatPlainTextMessage(payload: CaseReviewEmailPayload): string {
  const lines: string[] = [
    `Evaluate My Injury — ${payload.submissionType}`,
    `Reference ID: ${payload.referenceId}`,
    `Submitted At: ${payload.submittedAt}`,
    '',
    '--- Contact Information ---',
    `Name: ${payload.name}`,
    `Phone: ${payload.phone || 'Not provided'}`,
    `Email: ${payload.email || 'Not provided'}`,
    `Preferred Language: ${payload.language}`,
    `State: ${payload.state || 'Not provided'}`,
    '',
    '--- Case Overview ---',
    `Role in Accident: ${payload.role}`,
    `When It Happened: ${payload.when}`,
    `Apparent Fault: ${payload.fault}`,
    `Medical Care So Far: ${payload.care || 'Not specified'}`,
    `Currently Represented: ${payload.represented}`,
  ];

  if (payload.detailRows && payload.detailRows.length > 0) {
    lines.push('', '--- Additional Follow-up Details ---');
    for (const row of payload.detailRows) {
      lines.push(`${row.label}: ${row.value}`);
    }
  }

  if (payload.documentRows && payload.documentRows.length > 0) {
    lines.push('', '--- Attached Document Filenames ---');
    for (const doc of payload.documentRows) {
      lines.push(`${doc.label}: ${doc.files.join(', ')}`);
    }
  }

  return lines.join('\n');
}

function formatCustomerAutoReplyMessage(payload: CaseReviewEmailPayload): string {
  const firstName = payload.name.split(/\s+/)[0] || payload.name;
  return [
    `Hello ${firstName},`,
    '',
    'We received your case review submission on Evaluate My Injury.',
    'A person on our team will review your information, and an independent participating attorney in your area may reach out to discuss your matter.',
    '',
    `Reference ID: ${payload.referenceId}`,
    `Submitted At: ${payload.submittedAt}`,
    '',
    '--- Summary of Your Submission ---',
    `Role: ${payload.role}`,
    `When It Happened: ${payload.when}`,
    `State: ${payload.state || 'Not provided'}`,
    `Apparent Fault: ${payload.fault}`,
    `Medical Care So Far: ${payload.care || 'Not specified'}`,
    `Currently Represented: ${payload.represented}`,
    `Preferred Language: ${payload.language}`,
    `Phone: ${payload.phone || 'Not provided'}`,
    '',
    'Need to reach us sooner?',
    `Call or WhatsApp: ${SITE_PHONE_DISPLAY}`,
    `Email: ${SITE_EMAIL}`,
    '',
    'Please do not reply with medical records or imaging files.',
    'Submitting information does not create an attorney-client relationship with us or with any attorney, and there is never any obligation.',
  ].join('\n');
}

export async function sendCaseReviewNotification(
  payload: CaseReviewEmailPayload
): Promise<EmailSendResult> {
  const config = getEmailJsConfig();
  if (!config.isConfigured) {
    return { sent: false, skipped: true };
  }

  const subjectPrefix =
    payload.submissionType === 'Initial Case Review'
      ? 'New Case Review'
      : payload.submissionType === 'Follow-up Details Update'
      ? 'Case Details Updated'
      : 'Documents Added';

  const subject = `[Evaluate My Injury] ${subjectPrefix} (${payload.referenceId}) — ${payload.name}${
    payload.state ? ` (${payload.state})` : ''
  }`;

  const detailsSummary =
    payload.detailRows && payload.detailRows.length > 0
      ? payload.detailRows.map((r) => `${r.label}: ${r.value}`).join('\n')
      : 'None added yet';

  const documentsSummary =
    payload.documentRows && payload.documentRows.length > 0
      ? payload.documentRows.map((d) => `${d.label}: ${d.files.join(', ')}`).join('\n')
      : 'None attached yet';

  const adminTemplateParams: Record<string, string> = {
    to_email: config.toEmail,
    from_name: payload.name,
    from_email: payload.email || 'noreply@evaluatemyinjury.com',
    reply_to: payload.email || config.toEmail,
    subject,
    submission_type: payload.submissionType,
    reference_id: payload.referenceId,
    submitted_at: payload.submittedAt,
    client_name: payload.name,
    client_phone: payload.phone || 'Not provided',
    client_email: payload.email || 'Not provided',
    role: payload.role,
    when: payload.when,
    state: payload.state || 'Not provided',
    fault: payload.fault,
    medical_care: payload.care || 'Not specified',
    represented: payload.represented,
    language: payload.language,
    details_summary: detailsSummary,
    documents_summary: documentsSummary,
    message: formatPlainTextMessage(payload),
  };

  const customerEmail = payload.email.trim();
  const shouldSendCustomerAutoReply =
    Boolean(config.autoReplyTemplateId) &&
    VALID_EMAIL_RE.test(customerEmail) &&
    payload.submissionType === 'Initial Case Review';

  const autoReplySubject = `We received your case review (${payload.referenceId}) — Evaluate My Injury`;
  const autoReplyParams: Record<string, string> = {
    to_email: customerEmail,
    email: customerEmail,
    name: payload.name,
    from_name: 'Evaluate My Injury',
    reply_to: config.toEmail,
    title: autoReplySubject,
    subject: autoReplySubject,
    reference_id: payload.referenceId,
    submitted_at: payload.submittedAt,
    client_name: payload.name,
    client_phone: payload.phone || 'Not provided',
    client_email: customerEmail,
    support_phone: SITE_PHONE_DISPLAY,
    support_email: SITE_EMAIL,
    message: formatCustomerAutoReplyMessage(payload),
  };

  let adminSent = false;
  let customerSent = false;
  let lastError: string | undefined;

  try {
    await emailjs.send(config.serviceId, config.templateId, adminTemplateParams, {
      publicKey: config.publicKey,
    });
    adminSent = true;
  } catch (err) {
    lastError = err instanceof Error ? err.message : 'Failed to send email notification.';
  }

  if (shouldSendCustomerAutoReply) {
    // EmailJS enforces a ~1 req/sec limit on standard plans; wait briefly before sending the auto-reply.
    await new Promise((resolve) => setTimeout(resolve, 1100));
    try {
      await emailjs.send(config.serviceId, config.autoReplyTemplateId, autoReplyParams, {
        publicKey: config.publicKey,
      });
      customerSent = true;
    } catch {
      // Retry once after a short backoff in case of transient rate limiting
      await new Promise((resolve) => setTimeout(resolve, 1300));
      try {
        await emailjs.send(config.serviceId, config.autoReplyTemplateId, autoReplyParams, {
          publicKey: config.publicKey,
        });
        customerSent = true;
      } catch {
        customerSent = false;
      }
    }
  }

  if (!adminSent) {
    return { sent: false, customerSent, error: lastError };
  }

  return { sent: true, customerSent };
}
