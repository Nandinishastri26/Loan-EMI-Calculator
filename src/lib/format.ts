const grouped = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

export const formatNumber = (n: number): string => grouped.format(Math.round(n));
export const formatINR = (n: number): string => `₹${formatNumber(n)}`;

const trim = (x: number): string => parseFloat(x.toFixed(2)).toString();

/** 5000000 -> "50 Lakh", 12500000 -> "1.25 Crore" (Indian numbering words). */
export function amountInWords(n: number): string {
  if (n >= 1e7) return `${trim(n / 1e7)} Crore`;
  if (n >= 1e5) return `${trim(n / 1e5)} Lakh`;
  if (n >= 1e3) return `${trim(n / 1e3)} Thousand`;
  return String(n);
}

export function formatTenure(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (y === 0) return `${m} month${m === 1 ? '' : 's'}`;
  if (m === 0) return `${y} year${y === 1 ? '' : 's'}`;
  return `${y} yr ${m} mo`;
}

export const formatMonthYear = (d: Date): string =>
  d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
