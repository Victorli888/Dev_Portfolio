/**
 * Date helpers for the feed. Everything here runs on the server only, so the
 * rendered strings never have to match a client clock (no hydration mismatch).
 *
 * Day boundaries use a fixed time zone (the site owner's) so "Today" /
 * "Yesterday" are stable regardless of where the server runs (UTC on Vercel).
 */
const FEED_TIME_ZONE = 'America/Los_Angeles';

const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

const dayKeyFormat = new Intl.DateTimeFormat('en-CA', {
  timeZone: FEED_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const dayLabelFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: FEED_TIME_ZONE,
  weekday: 'long',
  month: 'short',
  day: 'numeric',
});

const HOUR = 3_600_000;
const DAY = 86_400_000;

/**
 * Under a day: hours/minutes. Otherwise whole calendar days in the feed time
 * zone, so the label always agrees with the day-group heading above it.
 */
export function formatRelative(date: Date, now: Date): string {
  const diff = date.getTime() - now.getTime();
  if (Math.abs(diff) < DAY) {
    if (Math.abs(diff) >= HOUR) return rtf.format(Math.round(diff / HOUR), 'hour');
    if (Math.abs(diff) >= 60_000) return rtf.format(Math.round(diff / 60_000), 'minute');
    return 'just now';
  }
  const days = Math.round(
    (Date.parse(`${dayKey(date)}T00:00:00Z`) - Date.parse(`${dayKey(now)}T00:00:00Z`)) / DAY,
  );
  return rtf.format(days, 'day');
}

/** YYYY-MM-DD in the feed time zone; used as the group key. */
export function dayKey(date: Date): string {
  return dayKeyFormat.format(date);
}

export function dayLabel(key: string, now: Date): string {
  if (key === dayKey(now)) return 'Today';
  const yesterday = new Date(Date.parse(`${dayKey(now)}T12:00:00Z`) - DAY);
  if (key === yesterday.toISOString().slice(0, 10)) return 'Yesterday';
  return dayLabelFormat.format(new Date(`${key}T12:00:00Z`));
}
