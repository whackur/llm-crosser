const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

export function formatRelativeTime(timestamp: number, language: string): string {
  const elapsed = Date.now() - timestamp;
  const format = new Intl.RelativeTimeFormat(language, { numeric: "auto" });

  if (elapsed < MINUTE_MS) return format.format(0, "second");
  if (elapsed < HOUR_MS) return format.format(-Math.floor(elapsed / MINUTE_MS), "minute");
  if (elapsed < DAY_MS) return format.format(-Math.floor(elapsed / HOUR_MS), "hour");
  if (elapsed < 7 * DAY_MS) return format.format(-Math.floor(elapsed / DAY_MS), "day");
  return new Date(timestamp).toLocaleDateString(language);
}
