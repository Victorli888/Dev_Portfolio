export type FeedCategory = 'craft' | 'ai' | 'stack' | 'news' | 'video' | 'reddit';

export type FeedItem = {
  id: string;          // stable: normalized URL
  title: string;
  url: string;
  source: string;      // e.g. "Martin Fowler"
  category: FeedCategory;
  publishedAt: string; // ISO 8601
  summary?: string;    // plain text, max ~280 chars, HTML stripped
};
