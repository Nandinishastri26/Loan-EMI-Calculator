export interface LoanInput {
  principal: number;
  /** Annual interest rate in percent, e.g. 10.5 */
  annualRate: number;
  months: number;
}

export interface EmiSummary {
  emi: number;
  totalPayment: number;
  totalInterest: number;
  /** Share of the total payable that is interest, 0–1 */
  interestShare: number;
}

/** Standard reducing-balance EMI: P·r·(1+r)^n / ((1+r)^n − 1), with a 0% edge case. */
export function calculateEmi({ principal, annualRate, months }: LoanInput): EmiSummary {
  const r = annualRate / 12 / 100;
  const emi =
    r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;
  return { emi, totalPayment, totalInterest, interestShare: totalInterest / totalPayment };
}
