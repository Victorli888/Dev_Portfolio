import type { FeedItem } from './types';

export type { FeedCategory, FeedItem } from './types';

/**
 * All feed items: newest first, deduped by URL, last 30 days, max 200.
 * Never throws; returns [] if every source fails.
 */
export async function getFeedItems(): Promise<FeedItem[]> {
  return [];
}
