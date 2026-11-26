import DOMPurify from 'dompurify';

const FORBIDDEN_URL_SCHEME = /^\s*(?:javascript|vbscript|data\s*:\s*text\/html):/i;

/**
 * Sanitizes any dynamically injected HTML or rich markup using DOMPurify.
 */
export function sanitizeHtml(dirtyHtml: string): string {
  if (!dirtyHtml) return '';
  return DOMPurify.sanitize(dirtyHtml, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['script', 'iframe', 'object', 'embed', 'form', 'style'],
    FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'onfocus'],
  });
}

/**
 * Strips all HTML tags, null bytes, and script/event payloads from plain-text inputs.
 */
export function sanitizePlainText(input: string, maxLength = 300): string {
  if (!input) return '';
  const stripped = DOMPurify.sanitize(input.replace(/\0/g, ''), {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  });
  return stripped.trim().slice(0, maxLength);
}

/**
 * Validates dynamic URLs to block javascript:, vbscript:, and HTML data: URIs.
 */
export function sanitizeSafeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed || FORBIDDEN_URL_SCHEME.test(trimmed)) {
    return '#';
  }
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('mailto:')
  ) {
    return trimmed;
  }
  return '#';
}
