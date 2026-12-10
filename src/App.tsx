import { NumberField } from './components/NumberField';
import { ResultPanel } from './components/ResultPanel';
import { ThemeToggle } from './components/ThemeToggle';
import { UnitSwitch } from './components/UnitSwitch';
import { useLoanForm } from './hooks/useLoanForm';
import { useTheme } from './hooks/useTheme';
import { amountInWords, formatTenure } from './lib/format';
import { LIMITS } from './lib/validation';

export default function App() {
  const { theme, toggle } = useTheme();
  const f = useLoanForm();

  const tenureRange = f.form.unit === 'years' ? LIMITS.years : LIMITS.months;
  const tenureShort = f.form.unit === 'years' ? 'yr' : 'mo';
  const tenureNum = f.values.months === null ? null : f.form.unit === 'years' ? f.values.months / 12 : f.values.months;

  return (
    <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] place-items-center px-4 py-4 sm:px-8">
      <main className="w-full max-w-4xl rounded-2xl border border-line bg-surface p-5 shadow-card sm:px-9 sm:py-6">
        <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight">Loan EMI Calculator</h1>
            <p className="mt-1 text-muted">Work out your monthly instalment before you apply.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={f.reset}
              className="h-9 rounded-lg border border-line px-3.5 text-sm text-muted transition-colors hover:border-accent hover:text-ink"
            >
              Reset
            </button>
            <ThemeToggle theme={theme} onToggle={toggle} />
          </div>
        </header>

        <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10">
          <div className="space-y-3">
            <NumberField
              label="Loan amount"
              prefix="₹"
              group
              value={f.form.amount}
              onChange={(v) => f.setField('amount', v)}
              error={f.errors.amount}
              hint={f.values.amount !== null ? amountInWords(f.values.amount) : undefined}
              sliderLabel="Loan amount slider"
              slider={{
                min: 100_000, max: 20_000_000, step: 25_000,
                value: f.values.amount,
                minLabel: '₹1 Lakh', maxLabel: '₹2 Crore',
              }}
            />

            <NumberField
              label="Interest rate (per year)"
              inputMode="decimal"
              value={f.form.rate}
              onChange={(v) => f.setField('rate', v)}
              error={f.errors.rate}
              maxLength={6}
              suffix="%"
              sliderLabel="Interest rate slider"
              slider={{
                min: 1, max: 20, step: 0.05,
                value: f.values.rate,
                minLabel: '1%', maxLabel: '20%',
              }}
            />

            <NumberField
              label="Loan tenure"
              value={f.form.tenure}
              onChange={(v) => f.setField('tenure', v)}
              error={f.errors.tenure}
              maxLength={3}
              hint={f.values.months !== null && f.form.unit === 'months' && f.values.months >= 12 ? formatTenure(f.values.months) : undefined}
              suffix={<UnitSwitch value={f.form.unit} onChange={f.setUnit} />}
              sliderLabel="Loan tenure slider"
              slider={{
                min: tenureRange.min, max: tenureRange.max, step: 1,
                value: tenureNum,
                minLabel: `${tenureRange.min} ${tenureShort}`,
                maxLabel: `${tenureRange.max} ${tenureShort}`,
              }}
            />
          </div>

          <ResultPanel loan={f.loan} summary={f.summary} />
        </div>

      </main>
    </div>
  );
}
