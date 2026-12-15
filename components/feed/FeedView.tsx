'use client';

import type { MouseEvent, ReactNode } from 'react';
import type { FeedCategory } from '@/lib/feed';
import { CATEGORY_LABELS, FEED_CATEGORIES } from './categories';
import EmptyState from './EmptyState';

interface FeedViewProps {
  /** Active category, or null for All. */
  active: FeedCategory | null;
  /** Per-category counts, computed on the server. */
  counts: Record<FeedCategory, number>;
  total: number;
  /** The full, server-rendered list (every item tagged with data-feed-category). */
  children: ReactNode;
}

const chipBase =
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-sans text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';
const chipIdle = 'border-border text-ink-muted hover:border-brand hover:text-ink';
const chipActive = 'border-ink bg-ink text-cream';

/**
 * Swap the query string in place: no server round-trip, no scroll jump, and
 * Next syncs useSearchParams with native history calls. Modified clicks
 * (new tab, etc.) fall through to the real link.
 */
function replaceQuery(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }
  event.preventDefault();
  window.history.replaceState(null, '', event.currentTarget.getAttribute('href'));
}

function Chip({
  href,
  label,
  count,
  isActive,
}: {
  href: string;
  label: string;
  count: number;
  isActive: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        onClick={replaceQuery}
        aria-current={isActive ? 'page' : undefined}
        className={`${chipBase} ${isActive ? chipActive : chipIdle}`}
      >
        {label}
        <span className={`tabular-nums text-xs ${isActive ? 'text-cream/75' : 'text-ink-muted'}`}>
          {count}
        </span>
      </a>
    </li>
  );
}

/**
 * Chips + list. Filtering is pure CSS over the server-rendered list, so the
 * same markup works as the unfiltered Suspense fallback (and without JS).
 * `active` is always a validated FeedCategory, so the selector is safe.
 */
export default function FeedView({ active, counts, total, children }: FeedViewProps) {
  const isEmpty = total === 0 || (active !== null && counts[active] === 0);

  return (
    <div className="space-y-10">
      <nav aria-label="Filter by category">
        <ul className="flex flex-wrap gap-2">
          <Chip href="/feed" label="All" count={total} isActive={active === null} />
          {/* Hide categories with no items (e.g. a source that's down or excluded).
              The active one stays so a direct ?category= link still shows its state. */}
          {FEED_CATEGORIES.filter((c) => counts[c] > 0 || c === active).map((category) => (
            <Chip
              key={category}
              href={`/feed?category=${category}`}
              label={CATEGORY_LABELS[category]}
              count={counts[category]}
              isActive={active === category}
            />
          ))}
        </ul>
      </nav>

      {active && !isEmpty && (
        <style>{`[data-feed-list] [data-feed-category]:not([data-feed-category="${active}"]),[data-feed-list] [data-feed-day]:not([data-feed-categories~="${active}"]){display:none}`}</style>
      )}

      {isEmpty ? (
        <EmptyState categoryLabel={total > 0 && active ? CATEGORY_LABELS[active] : null} />
      ) : (
        <div data-feed-list="">{children}</div>
      )}
    </div>
  );
}
