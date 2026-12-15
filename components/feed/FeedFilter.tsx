'use client';

import { useSearchParams } from 'next/navigation';
import type { ComponentProps } from 'react';
import { isFeedCategory } from './categories';
import FeedView from './FeedView';

/**
 * Reads ?category= on the client so the page itself stays static (ISR).
 * Must be rendered inside a <Suspense> boundary: during prerender the
 * boundary's fallback (the unfiltered FeedView) is what ends up in the HTML.
 */
export default function FeedFilter(props: Omit<ComponentProps<typeof FeedView>, 'active'>) {
  const raw = useSearchParams().get('category');
  return <FeedView {...props} active={isFeedCategory(raw) ? raw : null} />;
}
