import type { Theme } from '../hooks/useTheme';

const icon = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

export function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={onToggle}
      role="switch"
      aria-checked={dark}
      aria-label="Dark theme"
      className="relative grid h-9 w-[72px] shrink-0 grid-cols-2 items-center rounded-full border border-line bg-field p-0.5"
    >
      {/* sliding highlight sits behind whichever icon is active */}
      <span
        aria-hidden="true"
        className={`absolute left-0.5 top-0.5 h-[30px] w-[34px] rounded-full bg-accent transition-transform duration-200 ${dark ? 'translate-x-[34px]' : ''}`}
      />
      <span className={`relative z-10 grid h-[30px] place-items-center transition-colors ${dark ? 'text-muted' : 'text-accent-ink'}`}>
        <svg {...icon}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </span>
      <span className={`relative z-10 grid h-[30px] place-items-center transition-colors ${dark ? 'text-accent-ink' : 'text-muted'}`}>
        <svg {...icon}>
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      </span>
    </button>
  );
}
