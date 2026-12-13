/**
 * Supported display currencies.
 * All amounts are stored in USD and converted for display only.
 * Rates are APPROXIMATE (Dec 2026) — in production the backend should
 * return live rates (e.g. GET /api/rates) and replace this table.
 */
export const CURRENCIES = [
  { code: 'USD', label: 'USD $', rate: 1 },
  { code: 'EGP', label: 'EGP ج.م', rate: 51.5 },
  { code: 'EUR', label: 'EUR €', rate: 0.86 },
  { code: 'GBP', label: 'GBP £', rate: 0.75 },
  { code: 'SAR', label: 'SAR ر.س', rate: 3.75 },
  { code: 'AED', label: 'AED د.إ', rate: 3.67 },
] as const;

export type CurrencyCode = (typeof CURRENCIES)[number]['code'];

export const rateOf = (code: string) => CURRENCIES.find((c) => c.code === code)?.rate ?? 1;

export const isCurrency = (v: unknown): v is CurrencyCode => CURRENCIES.some((c) => c.code === v);
