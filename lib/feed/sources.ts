import type { FeedCategory } from './types';

export type FeedSource = {
  name: string;
  url: string;
  category: FeedCategory;
};

const yt = (channelId: string) =>
  `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;

// Every URL below was curled on 2026-12-14 and returned RSS 2.0 or Atom.
export const FEED_SOURCES: FeedSource[] = [
  // craft
  { name: 'The Pragmatic Engineer', url: 'https://newsletter.pragmaticengineer.com/feed', category: 'craft' },
  { name: 'Martin Fowler', url: 'https://martinfowler.com/feed.atom', category: 'craft' },
  { name: 'Tidy First? (Kent Beck)', url: 'https://tidyfirst.substack.com/feed', category: 'craft' },
  { name: 'Refactoring (Luca Rossi)', url: 'https://refactoring.fm/feed', category: 'craft' },
  { name: 'ByteByteGo', url: 'https://blog.bytebytego.com/feed', category: 'craft' },
  { name: 'InfoQ', url: 'https://feed.infoq.com/', category: 'craft' },
  { name: 'Stripe Engineering', url: 'https://stripe.com/blog/feed.rss', category: 'craft' },
  { name: 'A Life Engineered', url: 'https://alifeengineered.substack.com/feed', category: 'craft' },

  // ai
  { name: 'Simon Willison', url: 'https://simonwillison.net/atom/everything/', category: 'ai' },
  { name: 'Addy Osmani', url: 'https://addyo.substack.com/feed', category: 'ai' },
  { name: 'Latent Space', url: 'https://www.latent.space/feed', category: 'ai' },
  { name: 'Claude Code releases', url: 'https://github.com/anthropics/claude-code/releases.atom', category: 'ai' },

  // stack
  { name: 'Symfony Blog', url: 'https://feeds.feedburner.com/symfony/blog', category: 'stack' },
  { name: 'API Platform releases', url: 'https://github.com/api-platform/core/releases.atom', category: 'stack' },
  { name: 'stitcher.io', url: 'https://stitcher.io/rss', category: 'stack' },
  { name: 'PhpStorm Blog', url: 'https://blog.jetbrains.com/phpstorm/feed/', category: 'stack' },

  // news
  { name: 'Hacker News (best)', url: 'https://hnrss.org/best', category: 'news' },
  { name: 'Lobsters', url: 'https://lobste.rs/rss', category: 'news' },
  { name: 'TLDR Tech', url: 'https://tldr.tech/api/rss/tech', category: 'news' },
  { name: 'GitHub Blog', url: 'https://github.blog/feed/', category: 'news' },

  // video (channel IDs taken from each channel page's own externalId)
  { name: 'Modern Software Engineering', url: yt('UCCfqyGl3nq_V0bo64CjZh8g'), category: 'video' },
  { name: 'ByteByteGo (YouTube)', url: yt('UCZgt6AzoyjslHTC9dz0UoTw'), category: 'video' },
  { name: 'GOTO Conferences', url: yt('UCs_tLP3AiwYKwdUHpltJPuA'), category: 'video' },
  { name: 'ArjanCodes', url: yt('UCVhQ2NnY5Rskt6UjCUkJ_DA'), category: 'video' },
  { name: 'Fireship', url: yt('UCsBjURrPoezykLs9EqgamOA'), category: 'video' },
  { name: 'Anthropic', url: yt('UCrDwWp7EBBv4NwvScIpBDOA'), category: 'video' },
];
