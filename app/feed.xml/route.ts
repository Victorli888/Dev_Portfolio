import { getFeedItems, type FeedItem } from '@/lib/feed';

// Prerendered at build time, then regenerated in the background at most every
// 3 hours (ISR via route segment config; cacheComponents is off). Must stay a
// literal: Next statically analyzes it.
export const revalidate = 10800;

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dev-portfolio-psi-flame.vercel.app').replace(/\/+$/, '');

// Characters that are illegal in XML 1.0 even when escaped.
const INVALID_XML_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g;

function escapeXml(value: string): string {
  return value
    .replace(INVALID_XML_CHARS, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function renderItem(item: FeedItem): string {
  return [
    '    <item>',
    `      <title>${escapeXml(item.title)}</title>`,
    `      <link>${escapeXml(item.url)}</link>`,
    `      <guid isPermaLink="false">${escapeXml(item.id)}</guid>`,
    `      <pubDate>${new Date(item.publishedAt).toUTCString()}</pubDate>`,
    `      <dc:creator>${escapeXml(item.source)}</dc:creator>`,
    `      <category>${escapeXml(item.category)}</category>`,
    item.summary ? `      <description>${escapeXml(item.summary)}</description>` : '',
    '    </item>',
  ].filter(Boolean).join('\n');
}

export async function GET() {
  const items = await getFeedItems();

  // Every source failed. At build time, emit a valid empty channel so the build
  // passes. During ISR regeneration, throw instead: Next keeps serving the last
  // good copy and retries on the next request, rather than caching an empty
  // feed for 3 hours. (`next build` sets NEXT_PHASE before prerendering.)
  if (items.length === 0 && process.env.NEXT_PHASE !== 'phase-production-build') {
    throw new Error('[feed] every source failed; keeping the previously cached /feed.xml');
  }

  const lastBuild = items[0]?.publishedAt ?? new Date().toISOString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Victor Li — Engineering Feed</title>
    <link>${escapeXml(`${SITE_URL}/feed`)}</link>
    <atom:link href="${escapeXml(`${SITE_URL}/feed.xml`)}" rel="self" type="application/rss+xml"/>
    <description>Software craft, AI tooling, the PHP/Symfony stack and engineering news, aggregated from the sources I follow.</description>
    <language>en</language>
    <lastBuildDate>${new Date(lastBuild).toUTCString()}</lastBuildDate>
    <ttl>180</ttl>
${items.map(renderItem).join('\n')}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
