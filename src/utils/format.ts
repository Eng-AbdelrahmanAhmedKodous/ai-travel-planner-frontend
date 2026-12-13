const DAY = 24 * 60 * 60 * 1000;

const parse = (d: string) => new Date(d + 'T00:00:00');

export function addDays(date: string, n: number): string {
  const d = parse(date);
  d.setDate(d.getDate() + n);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Inclusive number of days between two dates (same day = 1). */
export function tripLength(start: string, end: string): number {
  return Math.round((parse(end).getTime() - parse(start).getTime()) / DAY) + 1;
}

export function formatDate(date: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) {
  return parse(date).toLocaleDateString('en-GB', opts);
}

export function formatMoney(value: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);
}

export function today(): string {
  return addDays(new Date().toISOString().slice(0, 10), 0);
}

/** Deterministic gradient for a place name, used instead of photos. */
export function placeGradient(name: string): string {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return `linear-gradient(135deg, hsl(${h} 70% 45%), hsl(${(h + 40) % 360} 75% 60%))`;
}

export function mapEmbedUrl(query: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=13&output=embed`;
}
