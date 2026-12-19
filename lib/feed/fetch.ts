import type { FeedSource } from './sources';
import type { FeedItem } from './types';
import { parseFeed } from './parse';

export const USER_AGENT = 'DevPortfolioFeed/1.0 (+https://github.com/Victorli888/Dev_Portfolio)';
export const FETCH_TIMEOUT_MS = 8000;

/** Fetch and parse one source. Rejects on network error, timeout, non-2xx or bad XML. */
export async function fetchSource(source: FeedSource): Promise<FeedItem[]> {
  const res = await fetch(source.url, {
    headers: {
      'User-Agent': USER_AGENT,
      Accept: 'application/rss+xml, application/atom+xml, application/xml;q=0.9, text/xml;q=0.8, */*;q=0.1',
    },
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return parseFeed(await res.text(), source);
}
