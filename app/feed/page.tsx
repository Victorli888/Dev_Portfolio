import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import FeedContent from '@/components/feed/FeedContent';

export const metadata: Metadata = {
  title: 'Engineering Feed · Victor Li',
  description:
    'What I read to stay sharp: engineering craft, AI, the stack, industry news, talks, and threads.',
  alternates: {
    types: {
      'application/rss+xml': [{ url: '/feed.xml', title: 'Victor Li — Engineering Feed' }],
    },
  },
};

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

export default function FeedPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <main className="w-full max-w-[1600px] mx-auto py-16">
      <div className="px-4 sm:px-6 lg:px-[10%]">
        <div className="max-w-3xl space-y-12">
          <header className="space-y-4">
            <Link
              href="/"
              className={`inline-block rounded-sm font-sans text-xs font-semibold uppercase tracking-widest text-ink-muted hover:text-brand transition-colors duration-150 ${focusRing}`}
            >
              ← Victor Li
            </Link>
            <h1 className="font-display text-4xl font-bold tracking-tight text-ink">
              Engineering Feed<span className="text-brand">.</span>
            </h1>
            <p className="font-sans text-base text-ink-muted">
              What I read to stay sharp: craft, AI, tooling, news, talks, and threads from the last
              30 days.
            </p>
            <a
              href="/feed.xml"
              className={`inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 font-sans text-xs font-semibold uppercase tracking-widest text-ink-muted hover:border-brand hover:text-brand transition-colors duration-150 ${focusRing}`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="currentColor"
              >
                <circle cx="5" cy="19" r="2.5" />
                <path d="M2.5 9.5v3a9 9 0 0 1 9 9h3a12 12 0 0 0-12-12Z" />
                <path d="M2.5 2.5v3a16 16 0 0 1 16 16h3a19 19 0 0 0-19-19Z" />
              </svg>
              Subscribe via RSS
            </a>
          </header>

          <Suspense
            fallback={<p className="font-sans text-sm text-ink-muted">Loading the feed…</p>}
          >
            <FeedContent searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
