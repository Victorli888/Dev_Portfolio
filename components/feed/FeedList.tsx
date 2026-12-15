import type { FeedItem } from '@/lib/feed';
import { CATEGORY_LABELS } from './categories';
import { dayKey, dayLabel, formatRelative } from './format';

interface FeedListProps {
  items: FeedItem[];
  now: Date;
}

type DayGroup = { key: string; items: FeedItem[] };

function groupByDay(items: FeedItem[]): DayGroup[] {
  const groups: DayGroup[] = [];
  for (const item of items) {
    const key = dayKey(new Date(item.publishedAt));
    const last = groups[groups.length - 1];
    if (last && last.key === key) last.items.push(item);
    else groups.push({ key, items: [item] });
  }
  return groups;
}

function FeedEntry({ item, now }: { item: FeedItem; now: Date }) {
  const published = new Date(item.publishedAt);
  const validDate = !Number.isNaN(published.getTime());

  return (
    <li className="py-5" data-feed-category={item.category}>
      <article>
        <h3 className="font-display text-lg font-semibold leading-snug text-ink break-words">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm hover:text-brand transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {item.title}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </h3>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-xs text-ink-muted">
          <span className="font-medium">{item.source}</span>
          <span aria-hidden="true">·</span>
          <span
            className="rounded-full px-2 py-0.5 font-medium"
            style={{ background: 'rgba(115,165,202,0.15)', color: '#24678F' }}
          >
            {CATEGORY_LABELS[item.category] ?? item.category}
          </span>
          {validDate && (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={published.toISOString()} title={published.toUTCString()}>
                {formatRelative(published, now)}
              </time>
            </>
          )}
        </p>
        {item.summary && (
          <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted break-words">
            {item.summary}
          </p>
        )}
      </article>
    </li>
  );
}

export default function FeedList({ items, now }: FeedListProps) {
  const groups = groupByDay(items);

  return (
    <div className="space-y-10">
      {groups.map((group) => (
        <section
          key={group.key}
          aria-labelledby={`day-${group.key}`}
          data-feed-day=""
          data-feed-categories={[...new Set(group.items.map((item) => item.category))].join(' ')}
        >
          <h2
            id={`day-${group.key}`}
            className="font-sans text-xs font-semibold uppercase tracking-widest text-ink-muted border-b border-border pb-2"
          >
            {dayLabel(group.key, now)}
          </h2>
          <ul className="divide-y divide-border">
            {group.items.map((item) => (
              <FeedEntry key={item.id} item={item} now={now} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
