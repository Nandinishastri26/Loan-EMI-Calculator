import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { formatNumber } from '../lib/format';

interface SliderProps {
  min: number;
  max: number;
  step: number;
  /** Value to show on the slider; clamped into range. */
  value: number | null;
  minLabel: string;
  maxLabel: string;
}

interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  prefix?: string;
  suffix?: ReactNode;
  hint?: string;
  inputMode?: 'numeric' | 'decimal';
  /** Format digits with Indian grouping while typing (keeps the caret stable). */
  group?: boolean;
  maxLength?: number;
  slider?: SliderProps;
  sliderLabel: string;
}

export function NumberField({
  label, value, onChange, error, prefix, suffix, hint, inputMode = 'numeric', group, maxLength, slider, sliderLabel,
}: Props) {
  const id = useId();
  const errId = `${id}-err`;
  const inputRef = useRef<HTMLInputElement>(null);
  const caretDigits = useRef<number | null>(null);

  // After grouping commas are re-inserted, put the caret back after the same digit.
  useLayoutEffect(() => {
    const el = inputRef.current;
    const target = caretDigits.current;
    if (!el || target === null) return;
    caretDigits.current = null;
    let seen = 0;
    let pos = 0;
    while (pos < value.length && seen < target) {
      if (/\d/.test(value[pos])) seen++;
      pos++;
    }
    el.setSelectionRange(pos, pos);
  }, [value]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    if (!group) return onChange(raw);
    const caret = e.target.selectionStart ?? raw.length;
    const cleaned = raw.replace(/[₹,\s]/g, '');
    if (/^\d*$/.test(cleaned)) {
      if (cleaned.length > 11) return; // ignore absurdly long input
      caretDigits.current = raw.slice(0, caret).replace(/\D/g, '').length;
      onChange(cleaned ? formatNumber(Number(cleaned)) : '');
    } else {
      onChange(raw); // let validation explain what's wrong
    }
  }

  const pct = slider
    ? slider.value === null
      ? 0
      : Math.min(100, Math.max(0, ((slider.value - slider.min) / (slider.max - slider.min)) * 100))
    : 0;

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-muted">{label}</label>
        {hint && !error && <span className="tnum text-sm text-muted">{hint}</span>}
      </div>

      <div
        className={`flex items-center rounded-lg border bg-field transition-colors focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25 ${
          error ? 'border-danger focus-within:border-danger focus-within:ring-danger/25' : 'border-line'
        }`}
      >
        {prefix && <span className="pl-3.5 text-[17px] text-muted">{prefix}</span>}
        <input
          ref={inputRef}
          id={id}
          value={value}
          onChange={handleChange}
          inputMode={inputMode}
          autoComplete="off"
          spellCheck={false}
          maxLength={maxLength}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          className="tnum min-w-0 flex-1 bg-transparent px-3 py-2 text-[17px] outline-none placeholder:text-muted/60"
        />
        {suffix && <div className="pr-2 text-sm text-muted">{suffix}</div>}
      </div>

      {/* Always-present slot: an error appearing must not push the layout down. */}
      <div className="min-h-6 pt-1 text-sm text-danger md:h-6">
        {error && (
          <p id={errId} className="flex items-start gap-1.5 leading-5">
            <svg className="mt-[4px] shrink-0" width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm-.75 3.5h1.5v4h-1.5v-4zm0 5.5h1.5v1.5h-1.5V10z" />
            </svg>
            {error}
          </p>
        )}
      </div>

      {slider && (
        <div className="mt-1">
          <input
            type="range"
            className="range"
            aria-label={sliderLabel}
            min={slider.min}
            max={slider.max}
            step={slider.step}
            value={slider.value === null ? slider.min : Math.min(slider.max, Math.max(slider.min, slider.value))}
            onChange={(e) => onChange(group ? formatNumber(Number(e.target.value)) : e.target.value)}
            style={{ ['--pct' as string]: `${pct}%` }}
          />
          <div className="mt-0.5 flex justify-between text-xs text-muted">
            <span>{slider.minLabel}</span>
            <span>{slider.maxLabel}</span>
          </div>
        </div>
      )}
    </div>
  );
}
