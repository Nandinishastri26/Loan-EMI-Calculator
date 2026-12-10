import { describe, expect, it } from 'vitest';
import { calculateEmi } from './emi';
import { parseAmount, parseRate, parseTenure } from './validation';

describe('calculateEmi', () => {
  it('matches the standard reference value', () => {
    const { emi } = calculateEmi({ principal: 1_000_000, annualRate: 10, months: 120 });
    expect(emi).toBeCloseTo(13215.07, 2);
  });

  it('matches a 5 lakh, 10.5%, 5 year loan', () => {
    const s = calculateEmi({ principal: 500_000, annualRate: 10.5, months: 60 });
    expect(Math.round(s.emi)).toBe(10747);
    expect(Math.round(s.totalInterest)).toBe(144817);
  });

  it('handles a 0% rate without dividing by zero', () => {
    const s = calculateEmi({ principal: 120_000, annualRate: 0, months: 12 });
    expect(s.emi).toBe(10_000);
    expect(s.totalInterest).toBe(0);
  });
});

describe('validation', () => {
  it('amount', () => {
    expect(parseAmount('').error).toMatch(/Enter/);
    expect(parseAmount('12ab').error).toMatch(/numbers/);
    expect(parseAmount('5,000').error).toMatch(/Minimum/);
    expect(parseAmount('99,00,00,000').error).toMatch(/Maximum/);
    expect(parseAmount('₹ 50,00,000').value).toBe(5_000_000);
  });

  it('rate', () => {
    expect(parseRate('').error).toBeDefined();
    expect(parseRate('abc').error).toBeDefined();
    expect(parseRate('8.555').error).toMatch(/decimal/);
    expect(parseRate('0').error).toMatch(/between/);
    expect(parseRate('41').error).toMatch(/between/);
    expect(parseRate('8.5').value).toBe(8.5);
  });

  it('tenure respects the unit', () => {
    expect(parseTenure('31', 'years').error).toBeDefined();
    expect(parseTenure('31', 'months').value).toBe(31);
    expect(parseTenure('2', 'years').value).toBe(24);
    expect(parseTenure('1.5', 'years').error).toBeDefined();
  });
});
