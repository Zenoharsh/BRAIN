// Server and browser can be in different time zones, so pin publication dates
// to IST. Otherwise the same article shows different days on different pages.
const TIME_ZONE = 'Asia/Kolkata';

export function formatDate(dateString: string | undefined, month: 'short' | 'long' = 'long'): string {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    month,
    day: 'numeric',
    year: 'numeric',
    timeZone: TIME_ZONE,
  });
}
