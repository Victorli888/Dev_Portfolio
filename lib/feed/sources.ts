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
  { name: 'Charity Majors', url: 'https://charity.wtf/feed/', category: 'craft' },
  { name: 'Julia Evans', url: 'https://jvns.ca/atom.xml', category: 'craft' },
  { name: 'InfoQ', url: 'https://feed.infoq.com/', category: 'craft' },
  { name: 'Stripe Engineering', url: 'https://stripe.com/blog/feed.rss', category: 'craft' },

  // ai
  { name: 'Simon Willison', url: 'https://simonwillison.net/atom/everything/', category: 'ai' },
  { name: 'Addy Osmani', url: 'https://addyo.substack.com/feed', category: 'ai' },
  { name: 'Latent Space', url: 'https://www.latent.space/feed', category: 'ai' },
  { name: 'Claude Code releases', url: 'https://github.com/anthropics/claude-code/releases.atom', category: 'ai' },

  // stack
  { name: 'Symfony Blog', url: 'https://feeds.feedburner.com/symfony/blog', category: 'stack' },
  { name: 'API Platform releases', url: 'https://github.com/api-platform/core/releases.atom', category: 'stack' },
  { name: 'PHP.Watch', url: 'https://php.watch/feed/news.xml', category: 'stack' },
  { name: 'stitcher.io', url: 'https://stitcher.io/rss', category: 'stack' },
  { name: 'Matthias Noback', url: 'https://matthiasnoback.nl/index.xml', category: 'stack' },
  { name: 'PhpStorm Blog', url: 'https://blog.jetbrains.com/phpstorm/feed/', category: 'stack' },

  // news
  { name: 'Hacker News (best)', url: 'https://hnrss.org/best', category: 'news' },
  { name: 'Lobsters', url: 'https://lobste.rs/rss', category: 'news' },
  { name: 'Changelog News', url: 'https://changelog.com/news/feed', category: 'news' },
  { name: 'TLDR Tech', url: 'https://tldr.tech/api/rss/tech', category: 'news' },
  { name: 'GitHub Blog', url: 'https://github.blog/feed/', category: 'news' },

  // video (channel IDs taken from each channel page's own externalId)
  { name: 'Modern Software Engineering', url: yt('UCCfqyGl3nq_V0bo64CjZh8g'), category: 'video' },
  { name: 'Hussein Nasser', url: yt('UC_ML5xP23TOWKUcc-oAE_Eg'), category: 'video' },
  { name: 'ByteByteGo (YouTube)', url: yt('UCZgt6AzoyjslHTC9dz0UoTw'), category: 'video' },
  { name: 'GOTO Conferences', url: yt('UCs_tLP3AiwYKwdUHpltJPuA'), category: 'video' },
  { name: 'SymfonyCasts', url: yt('UClZfXDJYYRqGV60HQeEk46g'), category: 'video' },
  { name: 'CodeAesthetic', url: yt('UCaSCt8s_4nfkRglWCvNSDrg'), category: 'video' },
  { name: 'ArjanCodes', url: yt('UCVhQ2NnY5Rskt6UjCUkJ_DA'), category: 'video' },
  { name: 'Fireship', url: yt('UCsBjURrPoezykLs9EqgamOA'), category: 'video' },
  { name: 'Anthropic', url: yt('UCrDwWp7EBBv4NwvScIpBDOA'), category: 'video' },

  // reddit: DISABLED. On 2026-12-14 every https://www.reddit.com/r/<sub>/top/.rss?t=week
  // request answered HTTP 404 with an Atom "Not Found" stub (or 429) and
  // x-ratelimit-remaining: 0, with both a descriptive and a browser User-Agent;
  // old.reddit.com redirects to login. Unauthenticated RSS is blocked. Re-enable
  // these if that changes:
  // { name: 'r/ExperiencedDevs', url: 'https://www.reddit.com/r/ExperiencedDevs/top/.rss?t=week', category: 'reddit' },
  // { name: 'r/softwarearchitecture', url: 'https://www.reddit.com/r/softwarearchitecture/top/.rss?t=week', category: 'reddit' },
  // { name: 'r/programming', url: 'https://www.reddit.com/r/programming/top/.rss?t=week', category: 'reddit' },
  // { name: 'r/PHP', url: 'https://www.reddit.com/r/PHP/top/.rss?t=week', category: 'reddit' },
  // { name: 'r/symfony', url: 'https://www.reddit.com/r/symfony/top/.rss?t=week', category: 'reddit' },
  // { name: 'r/ClaudeAI', url: 'https://www.reddit.com/r/ClaudeAI/top/.rss?t=week', category: 'reddit' },
];
