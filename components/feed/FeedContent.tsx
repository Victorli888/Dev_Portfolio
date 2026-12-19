import { Suspense } from 'react';
import type { FeedCategory, FeedItem } from '@/lib/feed';
import { FEED_CATEGORIES } from './categories';
import FeedFilter from './FeedFilter';
import FeedList from './FeedList';
import FeedView from './FeedView';

/**
 * Server half of /feed. Renders the full list and the counts; it never reads
 * searchParams, so the route stays static. The client FeedFilter applies
 * ?category= on top of the same markup.
 */
export default function FeedContent({ items }: { items: FeedItem[] }) {
  const counts = Object.fromEntries(FEED_CATEGORIES.map((c) => [c, 0])) as Record<
    FeedCategory,
    number
  >;
  for (const item of items) {
    if (item.category in counts) counts[item.category] += 1;
  }

  const list = <FeedList items={items} now={new Date()} />;

  return (
    <Suspense
      fallback={
        <FeedView active={null} counts={counts} total={items.length}>
          {list}
        </FeedView>
      }
    >
      <FeedFilter counts={counts} total={items.length}>
        {list}
      </FeedFilter>
    </Suspense>
  );
}
