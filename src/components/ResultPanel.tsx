import { useAnimatedNumber } from '../hooks/useAnimatedNumber';
import type { EmiSummary, LoanInput } from '../lib/emi';
import { formatINR, formatNumber, formatTenure } from '../lib/format';
import { Donut } from './Donut';

const DASH = '—';

/**
 * The same markup renders for valid and invalid input; only the text changes.
 * That keeps the panel's height constant, so nothing jumps when an error appears.
 */
export function ResultPanel({ loan, summary }: { loan: LoanInput | null; summary: EmiSummary | null }) {
  const animated = useAnimatedNumber(summary ? summary.emi : null);
  const ready = loan !== null && summary !== null;
  const interestPct = ready ? Math.round(summary.interestShare * 100) : null;

  return (
    <section aria-labelledby="result-title" className="flex flex-col justify-between gap-5 rounded-xl bg-well p-5 sm:p-6">
      <div>
        <h2 id="result-title" className="text-sm text-muted">Monthly EMI</h2>
        <p
          className={`tnum mt-1 h-12 font-display text-5xl font-semibold leading-12 tracking-tight ${ready ? 'text-emi' : 'text-muted/50'}`}
          aria-hidden="true"
        >
          ₹{ready ? formatNumber(animated) : DASH}
        </p>
        <p className="mt-2 h-5 truncate text-sm text-muted">
          {ready ? `for ${formatTenure(loan.months)} (${loan.months} payments)` : 'Fix the highlighted fields'}
        </p>
        {/* Screen readers get the settled values, not the animation frames. */}
        <p className="sr-only" role="status">
          {ready
            ? `Monthly EMI ${formatINR(summary.emi)}. Total interest ${formatINR(summary.totalInterest)}. Total payable ${formatINR(summary.totalPayment)}.`
            : 'Enter valid loan details to see your EMI.'}
        </p>
      </div>

      <div className="result-breakdown flex items-center gap-4 sm:gap-6">
        <Donut interestShare={ready ? summary.interestShare : null} />
        <ul className="result-breakdown-legend space-y-3 text-sm">
          <li className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-principal" /> Principal
            <span className="tnum text-muted">{interestPct === null ? DASH : `${100 - interestPct}%`}</span>
          </li>
          <li className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-interest" /> Interest
            <span className="tnum text-muted">{interestPct === null ? DASH : `${interestPct}%`}</span>
          </li>
        </ul>
      </div>

      <dl className="divide-y divide-line border-t border-line text-sm sm:text-[15px]">
        <Row label="Principal amount" value={ready ? formatINR(loan.principal) : DASH} />
        <Row label="Total interest" value={ready ? formatINR(summary.totalInterest) : DASH} />
        <Row label="Total payable" value={ready ? formatINR(summary.totalPayment) : DASH} strong />
      </dl>
    </section>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-2.5">
      <dt className="min-w-0 truncate text-muted">{label}</dt>
      <dd className={`tnum shrink-0 whitespace-nowrap ${strong ? 'text-base font-semibold sm:text-lg' : 'font-medium'}`}>{value}</dd>
    </div>
  );
}
