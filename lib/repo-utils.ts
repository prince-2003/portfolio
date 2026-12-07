/** Formats a date as e.g. "December 15, 2023". */
export function formatDate(date: Date | null): string {
  if (!date) return "Unknown";

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

/** Formats a time as e.g. "2:30 PM". */
export function formatTime(date: Date | null): string {
  if (!date) return "Unknown";

  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}
