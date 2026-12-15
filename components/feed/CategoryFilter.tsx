import Link from 'next/link';
import type { FeedCategory } from '@/lib/feed';
import { CATEGORY_LABELS, FEED_CATEGORIES } from './categories';

interface CategoryFilterProps {
  active: FeedCategory | null;
  counts: Record<FeedCategory, number>;
  total: number;
}

const chipBase =
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-sans text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';
const chipIdle = 'border-border text-ink-muted hover:border-brand hover:text-ink';
const chipActive = 'border-ink bg-ink text-cream';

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
      <Link
        href={href}
        scroll={false}
        aria-current={isActive ? 'page' : undefined}
        className={`${chipBase} ${isActive ? chipActive : chipIdle}`}
      >
        {label}
        <span className={`tabular-nums text-xs ${isActive ? 'text-cream/75' : 'text-ink-muted'}`}>
          {count}
        </span>
      </Link>
    </li>
  );
}

/** URL-driven filter: plain links, so it works without JS and is shareable. */
export default function CategoryFilter({ active, counts, total }: CategoryFilterProps) {
  return (
    <nav aria-label="Filter by category">
      <ul className="flex flex-wrap gap-2">
        <Chip href="/feed" label="All" count={total} isActive={active === null} />
        {FEED_CATEGORIES.map((category) => (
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
  );
}
