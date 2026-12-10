# Loan EMI Calculator

A small, fast EMI calculator built with **React 19 + TypeScript + Tailwind CSS v4 + Vite**.
Enter a loan amount, interest rate and tenure to get the monthly EMI, total interest and total payable.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit tests (EMI maths + validation)
npm run build    # typecheck + production build
```

## Features

- **Inputs:** loan amount (₹, Indian digit grouping while typing), annual interest rate, tenure in years or months. Each has a number field and a synced slider.
- **Output:** monthly EMI, principal, total interest, total payable and a principal/interest donut.
- **Validation:** per-field rules with specific messages (required, numbers only, min/max, max 2 decimals, whole-number tenure, limits that change with the unit). Results are withheld until every field is valid, and errors only appear once a field has been edited.
- **Theming:** light and dark with a toggle. The choice is saved, otherwise the OS setting is followed, and there is no flash on load.
- **Accessibility:** labelled inputs, `aria-invalid` / `aria-describedby` on errors, keyboard-operable controls, visible focus, reduced motion respected, and a screen-reader summary of the result.

## Structure

```
src/
  lib/          pure logic: emi.ts, validation.ts, format.ts (+ unit tests)
  hooks/        useLoanForm (state + validation), useTheme, useAnimatedNumber
  components/   NumberField, ResultPanel, Donut, UnitSwitch, ThemeToggle, ErrorBoundary
  index.css     design tokens for both themes
```

- All calculation and validation is in `lib/` with no React imports, so it is unit-tested and reusable.
- Colours are semantic CSS variables (`--surface`, `--accent`, `--interest` ...) mapped into Tailwind, so components have no per-theme `dark:` variants. A new theme is one block of values.
- Results are memoised on the parsed values, so unrelated re-renders do no work.

## Formula

`EMI = P · r · (1 + r)^n / ((1 + r)^n − 1)` where `P` is the principal, `r` the monthly rate (annual rate / 12 / 100) and `n` the number of months. A 0% rate is handled separately as `P / n`.

Figures are estimates. A lender's EMI can differ slightly due to rounding, fees or rate changes.
