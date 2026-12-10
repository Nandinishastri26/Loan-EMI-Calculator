import { useCallback, useMemo, useState } from 'react';
import { calculateEmi, type EmiSummary, type LoanInput } from '../lib/emi';
import { parseAmount, parseRate, parseTenure, type Unit } from '../lib/validation';

export type FieldKey = 'amount' | 'rate' | 'tenure';

interface FormState {
  amount: string;
  rate: string;
  tenure: string;
  unit: Unit;
}

const DEFAULTS: FormState = { amount: '5,00,000', rate: '10.5', tenure: '5', unit: 'years' };
const PRISTINE: Record<FieldKey, boolean> = { amount: false, rate: false, tenure: false };

export function useLoanForm() {
  const [form, setForm] = useState<FormState>(DEFAULTS);
  const [dirty, setDirty] = useState(PRISTINE);

  const parsed = useMemo(
    () => ({
      amount: parseAmount(form.amount),
      rate: parseRate(form.rate),
      tenure: parseTenure(form.tenure, form.unit),
    }),
    [form],
  );

  // An error is only shown once the person has touched that field.
  const errors: Record<FieldKey, string | undefined> = {
    amount: dirty.amount ? parsed.amount.error : undefined,
    rate: dirty.rate ? parsed.rate.error : undefined,
    tenure: dirty.tenure ? parsed.tenure.error : undefined,
  };

  const loan: LoanInput | null = useMemo(() => {
    const { amount, rate, tenure } = parsed;
    if (amount.value === undefined || rate.value === undefined || tenure.value === undefined) return null;
    return { principal: amount.value, annualRate: rate.value, months: tenure.value };
  }, [parsed]);

  const summary: EmiSummary | null = useMemo(() => (loan ? calculateEmi(loan) : null), [loan]);

  const setField = useCallback((key: FieldKey, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setDirty((d) => ({ ...d, [key]: true }));
  }, []);

  const setUnit = useCallback((unit: Unit) => {
    setForm((f) => {
      if (f.unit === unit) return f;
      let tenure = f.tenure;
      if (/^\d+$/.test(f.tenure)) {
        const n = Number(f.tenure);
        tenure = unit === 'months' ? String(n * 12) : String(Math.max(1, Math.round(n / 12)));
      }
      return { ...f, unit, tenure };
    });
  }, []);

  const reset = useCallback(() => {
    setForm(DEFAULTS);
    setDirty(PRISTINE);
  }, []);

  /** Per-field parsed values (null while that field is invalid), so sliders and hints stay live even if another field is wrong. */
  const values = {
    amount: parsed.amount.value ?? null,
    rate: parsed.rate.value ?? null,
    months: parsed.tenure.value ?? null,
  };

  return { form, errors, values, loan, summary, setField, setUnit, reset };
}
