const R = 42;
const C = 2 * Math.PI * R;

/** Principal ring with the interest share on top, from 12 o'clock. `null` draws an empty ring. */
export function Donut({ interestShare }: { interestShare: number | null }) {
  const empty = interestShare === null;
  const pct = empty ? 0 : Math.round(interestShare * 100);
  const arc = empty ? 0 : Math.max(0, Math.min(1, interestShare)) * C;
  return (
    <div
      className="result-breakdown-donut relative h-32 w-32 shrink-0"
      role="img"
      aria-label={empty ? 'Interest share unavailable' : `${pct}% of the total payable is interest`}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle
          cx="50" cy="50" r={R} fill="none" strokeWidth="13"
          stroke={empty ? 'var(--line)' : 'var(--principal)'}
          className="transition-[stroke] duration-300"
        />
        <circle
          cx="50" cy="50" r={R} fill="none" stroke="var(--interest)" strokeWidth="13"
          strokeDasharray={`${arc} ${C}`}
          className="transition-[stroke-dasharray] duration-300"
        />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <span className="result-breakdown-donut-value tnum font-display text-2xl font-semibold leading-none">{empty ? '—' : `${pct}%`}</span>
        <span className="result-breakdown-donut-label mt-1 text-xs text-muted">interest</span>
      </div>
    </div>
  );
}
