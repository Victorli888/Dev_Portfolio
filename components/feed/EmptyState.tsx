import Link from 'next/link';

interface EmptyStateProps {
  /** Label of the active category, or null when the whole feed is empty. */
  categoryLabel: string | null;
}

export default function EmptyState({ categoryLabel }: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-dashed border-border px-6 py-12 text-center">
      {categoryLabel ? (
        <>
          <p className="font-display text-lg font-semibold text-ink">
            Nothing in {categoryLabel} lately
          </p>
          <p className="mt-2 font-sans text-sm text-ink-muted">
            No posts in this category from the last 30 days.{' '}
            <Link
              href="/feed"
              className="font-medium text-ink underline underline-offset-4 decoration-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              See everything
            </Link>
          </p>
        </>
      ) : (
        <>
          <p className="font-display text-lg font-semibold text-ink">The feed is quiet right now</p>
          <p className="mt-2 font-sans text-sm text-ink-muted">
            Sources may be temporarily unavailable. Check back later, or subscribe via RSS to get
            new posts as they land.
          </p>
        </>
      )}
    </div>
  );
}
