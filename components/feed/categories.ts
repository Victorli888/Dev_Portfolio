import type { FeedCategory } from '@/lib/feed';

/** Display order for the filter chips. */
export const FEED_CATEGORIES: readonly FeedCategory[] = [
  'craft',
  'ai',
  'stack',
  'news',
  'video',
];

export const CATEGORY_LABELS: Record<FeedCategory, string> = {
  craft: 'Craft',
  ai: 'AI',
  stack: 'Stack',
  news: 'News',
  video: 'Video',
};

export function isFeedCategory(value: unknown): value is FeedCategory {
  return typeof value === 'string' && (FEED_CATEGORIES as readonly string[]).includes(value);
}
