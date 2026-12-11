import { STUDIO_BRAND } from '@/data/landing';

/**
 * Normalizes a stored or user-entered LinkedIn value (full URL, schemeless domain,
 * `/in/...` path, or bare handle like `/francisamoako`) into a canonical external HTTPS URL.
 */
export function normalizeLinkedinUrl(raw?: string | null): string {
  const value = raw?.trim();
  if (!value || value === '#') {
    return STUDIO_BRAND.defaultLinkedinUrl;
  }

  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  const withoutLeadingSlashes = value.replace(/^\/+/, '');
  if (/^(www\.)?linkedin\.com\//i.test(withoutLeadingSlashes)) {
    return `https://${withoutLeadingSlashes.replace(/^linkedin\.com\//i, 'www.linkedin.com/')}`;
  }

  if (/^in\//i.test(withoutLeadingSlashes)) {
    return `https://www.linkedin.com/${withoutLeadingSlashes}`;
  }

  const handle = withoutLeadingSlashes.replace(/^@/, '');
  return handle ? `https://www.linkedin.com/in/${handle}` : STUDIO_BRAND.defaultLinkedinUrl;
}

/**
 * Ensures an external social URL has an explicit `https://` scheme so anchors never
 * resolve as relative paths on the current origin.
 */
export function normalizeExternalUrl(raw?: string | null, fallback = '#'): string {
  const value = raw?.trim();
  if (!value || value === '#') return fallback;
  if (/^https?:\/\//i.test(value)) return value;
  if (/^www\.|[a-z0-9-]+\.[a-z]{2,}/i.test(value)) {
    return `https://${value.replace(/^\/+/, '')}`;
  }
  return fallback;
}
