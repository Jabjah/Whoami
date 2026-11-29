/* Shared drawing constants and small helpers for the signature visuals. */

/** A side-on trainer drawn in a 140×74 box (origin top-left). */
export const SHOE_UPPER =
  'M10 62 C8 44 12 30 22 26 L44 22 C52 34 62 40 76 42 C96 44 116 46 128 52 C134 55 134 60 132 62 Z';
export const SHOE_SOLE = 'M8 62 L132 62 C138 62 138 72 132 72 L12 72 C4 72 4 62 8 62 Z';
export const SHOE_DETAIL = 'M22 26 C30 20 40 18 44 22 M54 34 L62 28 M62 38 L70 31 M70 41 L78 34 M14 52 C40 50 80 52 120 56';

/** Splits a label onto at most two lines at the middle-most space. */
export function splitTwoLines(s: string): string[] {
  const words = s.split(' ');
  if (words.length < 2) return [s];
  let best = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i += 1) {
    const diff = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = i;
    }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')];
}

/** Point on a circle; degrees clockwise from +x (SVG y points down). */
export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}
