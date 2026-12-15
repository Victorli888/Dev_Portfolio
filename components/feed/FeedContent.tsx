import { getFeedItems, type FeedCategory } from '@/lib/feed';
import { CATEGORY_LABELS, FEED_CATEGORIES, isFeedCategory } from './categories';
import CategoryFilter from './CategoryFilter';
import EmptyState from './EmptyState';
import FeedList from './FeedList';

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

/**
 * Request-dependent part of /feed (reads searchParams). Kept separate from the
 * static header so it can sit inside a Suspense boundary.
 */
export default async function FeedContent({ searchParams }: { searchParams: SearchParams }) {
  const [{ category: rawCategory }, items] = await Promise.all([searchParams, getFeedItems()]);
  const active = isFeedCategory(rawCategory) ? rawCategory : null;

  const counts = Object.fromEntries(FEED_CATEGORIES.map((c) => [c, 0])) as Record<
    FeedCategory,
    number
  >;
  for (const item of items) {
    if (item.category in counts) counts[item.category] += 1;
  }

  const visible = active ? items.filter((item) => item.category === active) : items;
  const now = new Date();

  return (
    <div className="space-y-10">
      <CategoryFilter active={active} counts={counts} total={items.length} />
      {visible.length > 0 ? (
        <FeedList items={visible} now={now} />
      ) : (
        <EmptyState categoryLabel={items.length > 0 && active ? CATEGORY_LABELS[active] : null} />
      )}
    </div>
  );
}
