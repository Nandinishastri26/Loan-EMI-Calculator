import { formatINR } from './format';

export type Unit = 'years' | 'months';

export const LIMITS = {
  amount: { min: 10_000, max: 100_000_000 },
  rate: { min: 0.1, max: 40 },
  years: { min: 1, max: 30 },
  months: { min: 1, max: 360 },
} as const;

export type Parsed = { value: number; error?: undefined } | { value?: undefined; error: string };

const fail = (error: string): Parsed => ({ error });

export function parseAmount(raw: string): Parsed {
  const cleaned = raw.replace(/[₹,\s]/g, '');
  if (cleaned === '') return fail('Enter the loan amount');
  if (!/^\d+$/.test(cleaned)) return fail('Use numbers only');
  const value = Number(cleaned);
  const { min, max } = LIMITS.amount;
  if (value < min) return fail(`Minimum amount is ${formatINR(min)}`);
  if (value > max) return fail(`Maximum amount is ${formatINR(max)}`);
  return { value };
}

export function parseRate(raw: string): Parsed {
  const cleaned = raw.trim().replace(/%$/, '');
  if (cleaned === '') return fail('Enter the interest rate');
  if (/^\d+\.\d{3,}$/.test(cleaned)) return fail('Use up to 2 decimal places');
  if (!/^\d+(\.\d{0,2})?$/.test(cleaned)) return fail('Use numbers only, e.g. 8.5');
  const value = Number(cleaned);
  const { min, max } = LIMITS.rate;
  if (value < min || value > max) return fail(`Rate must be between ${min}% and ${max}%`);
  return { value };
}

/** Returns tenure in months. */
export function parseTenure(raw: string, unit: Unit): Parsed {
  const cleaned = raw.trim();
  if (cleaned === '') return fail('Enter the loan tenure');
  if (!/^\d+$/.test(cleaned)) return fail('Use whole numbers only');
  const n = Number(cleaned);
  const { min, max } = LIMITS[unit];
  if (n < min || n > max) return fail(`Tenure must be between ${min} and ${max} ${unit}`);
  return { value: unit === 'years' ? n * 12 : n };
}
