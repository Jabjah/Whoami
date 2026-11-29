import { useEffect, useState } from 'react';

/**
 * Returns `active`, but always `false` for the first painted frame after mount,
 * so CSS transitions keyed on the active state run even when a component
 * mounts already active.
 */
export function useArmed(active: boolean): boolean {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!active) {
      setArmed(false);
      return;
    }
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setArmed(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [active]);
  return active && armed;
}
