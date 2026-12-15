/**
 * Resolve `href` against `base` and return it only if it is an http(s) URL.
 * Anything else (javascript:, data:, garbage) is rejected.
 */
export function safeHttpUrl(href: string, base: string): string | null {
  try {
    const url = new URL(href.trim(), base);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}

/** Stable identity for dedupe: lowercase host, no hash, no utm_*, no trailing slash. */
export function normalizeUrl(href: string): string {
  const url = new URL(href);
  url.hash = '';
  url.hostname = url.hostname.toLowerCase();
  for (const key of [...url.searchParams.keys()]) {
    if (key.toLowerCase().startsWith('utm_')) url.searchParams.delete(key);
  }
  if (url.pathname.length > 1) url.pathname = url.pathname.replace(/\/+$/, '');
  return url.toString().replace(/\/(?=$|\?)/, '');
}
