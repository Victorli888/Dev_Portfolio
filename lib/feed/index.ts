import type { FeedItem } from './types';
import { FEED_SOURCES, type FeedSource } from './sources';
import { fetchSource } from './fetch';

export type { FeedCategory, FeedItem } from './types';

const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_ITEMS = 200;
// High-volume sources (HN, Lobsters, Simon Willison) would otherwise fill the
// 200 cap within a few days and push every slower source out of the feed.
const MAX_PER_SOURCE = 10;

const byNewest = (a: FeedItem, b: FeedItem) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt);

/** Newest first, deduped by normalized URL, last 30 days, ≤10 per source, at most 200. */
export function mergeFeedItems(lists: FeedItem[][], now = Date.now()): FeedItem[] {
  const cutoff = now - MAX_AGE_MS;
  const seen = new Set<string>();
  return lists
    .flatMap((list) =>
      list
        .filter((item) => Date.parse(item.publishedAt) >= cutoff)
        .sort(byNewest)
        .slice(0, MAX_PER_SOURCE),
    )
    .sort(byNewest)
    .filter((item) => (seen.has(item.id) ? false : (seen.add(item.id), true)))
    .slice(0, MAX_ITEMS);
}

/**
 * All feed items: newest first, deduped by URL, last 30 days, max 200.
 * Never throws: a failing source is logged and skipped; if every source
 * fails the result is [].
 */
export async function getFeedItems(sources: FeedSource[] = FEED_SOURCES): Promise<FeedItem[]> {
  try {
    const results = await Promise.allSettled(sources.map(fetchSource));
    const lists: FeedItem[][] = [];
    results.forEach((result, i) => {
      if (result.status === 'fulfilled') {
        lists.push(result.value);
      } else {
        const reason = result.reason instanceof Error ? result.reason.message : String(result.reason);
        console.warn(`[feed] ${sources[i].name} failed: ${reason}`);
      }
    });
    return mergeFeedItems(lists);
  } catch (error) {
    console.warn('[feed] unexpected error, returning no items:', error);
    return [];
  }
}
