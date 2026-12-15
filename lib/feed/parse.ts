import { XMLParser } from 'fast-xml-parser';
import type { FeedSource } from './sources';
import type { FeedItem } from './types';
import { toPlainText, truncate } from './text';
import { normalizeUrl, safeHttpUrl } from './url';

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  removeNSPrefix: true, // content:encoded -> encoded, media:group -> group, dc:date -> date
  parseTagValue: false, // keep titles like "2026" or "v2.1.0" as strings
  isArray: (name) => name === 'item' || name === 'entry' || name === 'link',
});

type Node = Record<string, unknown>;

/** Text content of a parsed node, whatever shape the parser gave it. */
function text(value: unknown): string {
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  if (Array.isArray(value)) return text(value[0]);
  if (typeof value === 'object') return text((value as Node)['#text']);
  return '';
}

function firstText(...values: unknown[]): string {
  for (const value of values) {
    const t = text(value).trim();
    if (t) return t;
  }
  return '';
}

/** RSS <link>text</link>, or Atom <link rel="alternate" href="..."/>. */
function pickLink(links: unknown): string {
  if (!Array.isArray(links)) return '';
  const nodes = links as unknown[];
  const atom = nodes.filter((l): l is Node => typeof l === 'object' && l !== null && '@_href' in l);
  if (atom.length > 0) {
    const alternate = atom.find((l) => !l['@_rel'] || l['@_rel'] === 'alternate') ?? atom[0];
    return String(alternate['@_href'] ?? '');
  }
  return firstText(...nodes);
}

function toItem(source: FeedSource, raw: {
  title: string; link: string; date: string; summaryHtml: string;
}): FeedItem | null {
  const url = safeHttpUrl(raw.link, source.url);
  const title = toPlainText(raw.title);
  const time = Date.parse(raw.date);
  if (!url || !title || Number.isNaN(time)) return null;
  const summary = truncate(toPlainText(raw.summaryHtml));
  return {
    id: normalizeUrl(url),
    title: truncate(title, 300),
    url,
    source: source.name,
    category: source.category,
    publishedAt: new Date(time).toISOString(),
    // Skip link-only stubs such as Lobsters' "Comments".
    ...(summary.length >= 20 ? { summary } : {}),
  };
}

/** Parse an RSS 2.0, RSS 1.0 (RDF) or Atom document. Throws on malformed XML. */
export function parseFeed(xml: string, source: FeedSource): FeedItem[] {
  const doc = parser.parse(xml) as Node;
  const rss = doc.rss as Node | undefined;
  const rdf = doc.RDF as Node | undefined;
  const atom = doc.feed as Node | undefined;

  let raws: Array<Parameters<typeof toItem>[1]>;
  if (rss || rdf) {
    const items = ((rss?.channel as Node | undefined)?.item ?? rdf?.item ?? []) as Node[];
    raws = items.map((item) => ({
      title: text(item.title),
      link: pickLink(item.link) || (item.guid && text(item.guid).startsWith('http') ? text(item.guid) : ''),
      date: firstText(item.pubDate, item.date, item.published, item.updated),
      summaryHtml: firstText(item.description, item.encoded, item.summary),
    }));
  } else if (atom) {
    const entries = (atom.entry ?? []) as Node[];
    raws = entries.map((entry) => ({
      title: text(entry.title),
      link: pickLink(entry.link),
      date: firstText(entry.published, entry.updated),
      summaryHtml: firstText(entry.summary, entry.content, (entry.group as Node | undefined)?.description),
    }));
  } else {
    throw new Error('not an RSS or Atom document');
  }

  return raws.map((raw) => toItem(source, raw)).filter((item): item is FeedItem => item !== null);
}
