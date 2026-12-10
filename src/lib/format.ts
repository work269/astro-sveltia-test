// Event times are saved without a timezone, so we read and show them as written.
export function formatEventDate(d: Date): string {
  return d.toLocaleString('en-US', {
    timeZone: 'UTC',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function formatTime(d: Date): string {
  return d.toLocaleString('en-US', { timeZone: 'UTC', hour: '2-digit', minute: '2-digit', hour12: false });
}

// "2027-01-20T19:00" as written in the CMS, for datetime attributes and schema.
export function localIso(d: Date): string {
  return d.toISOString().slice(0, 16);
}
