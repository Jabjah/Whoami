import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './useReducedMotion';

/**
 * Tweens a number towards `target` (ease-out). Starts at `from` on mount when given,
 * so a freshly mounted counter can still count up. A new target mid-tween restarts
 * from the current value, so pressing next never waits on an animation.
 * Snaps instantly under prefers-reduced-motion.
 */
export function useTween(target: number, durationMs = 700, from?: number): number {
  const [value, setValue] = useState(from ?? target);
  const valueRef = useRef(value);
  valueRef.current = value;

  useEffect(() => {
    const start = valueRef.current;
    if (start === target) return;
    if (prefersReducedMotion() || durationMs <= 0) {
      setValue(target);
      return;
    }
    let frame = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(start + (target - start) * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, durationMs]);

  return value;
}
