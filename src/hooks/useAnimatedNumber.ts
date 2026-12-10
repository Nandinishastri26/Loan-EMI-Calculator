import { useEffect, useRef, useState } from 'react';

/** Eases toward `target` so the headline figure settles instead of jumping. Respects reduced motion. */
export function useAnimatedNumber(target: number | null, duration = 260): number {
  const [value, setValue] = useState(target ?? 0);
  const from = useRef(value);

  useEffect(() => {
    if (target === null) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      from.current = target;
      setValue(target);
      return;
    }
    const start = performance.now();
    const origin = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const v = origin + (target - origin) * eased;
      from.current = v;
      setValue(v);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}
