import type { Unit } from '../lib/validation';

const OPTIONS: { value: Unit; label: string; full: string }[] = [
  { value: 'years', label: 'Yr', full: 'Years' },
  { value: 'months', label: 'Mo', full: 'Months' },
];

export function UnitSwitch({ value, onChange }: { value: Unit; onChange: (u: Unit) => void }) {
  return (
    <div role="radiogroup" aria-label="Tenure unit" className="flex rounded-md bg-well p-0.5">
      {OPTIONS.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={o.full}
            onClick={() => onChange(o.value)}
            className={`rounded px-2.5 py-1 text-sm font-medium transition-colors ${
              active ? 'bg-accent text-accent-ink' : 'text-muted hover:text-ink'
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
