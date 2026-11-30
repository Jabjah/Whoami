import { useEffect, useState } from 'react';
import { visualText } from '../../content';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';

const SHOE_UPPER =
  'M10 62 C8 44 12 30 22 26 L44 22 C52 34 62 40 76 42 C96 44 116 46 128 52 C134 55 134 60 132 62 Z';
const SHOE_SOLE = 'M8 62 L132 62 C138 62 138 72 132 72 L12 72 C4 72 4 62 8 62 Z';
const SHOE_DETAIL = 'M22 26 C30 20 40 18 44 22 M54 34 L62 28 M62 38 L70 31 M70 41 L78 34 M14 52 C40 50 80 52 120 56';

const R = 50;
const CIRC = 2 * Math.PI * R;

/** Splits "match 94%" into its word, number and suffix so the number can count up. */
function splitScore(s: string): { word: string; value: number; suffix: string } {
  const m = /^(.*?)(\d+)(\D*)$/.exec(s);
  if (!m) return { word: s, value: 0, suffix: '' };
  return { word: (m[1] ?? '').trim(), value: Number(m[2]), suffix: m[3] ?? '' };
}

/** Counts up to `target` once `on` (snaps under prefers-reduced-motion; lands on target even without rAF). */
export function useCountUp(target: number, on: boolean, delayMs: number, durMs: number): number {
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
  const [v, setV] = useState(reduced ? target : 0);
  useEffect(() => {
    if (reduced) {
      setV(target);
      return;
    }
    if (!on) {
      setV(0);
      return;
    }
    let raf = 0;
    const start = performance.now() + delayMs;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / durMs));
      setV(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // rAF may never fire (background tab, headless): land on the final number regardless.
    const fallback = window.setTimeout(() => setV(target), delayMs + durMs + 150);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fallback);
    };
  }, [on, target, delayMs, durMs, reduced]);
  return v;
}

/** Chapter 2: a messy retailer listing snaps onto the clean catalog entry; confidence counts up. */
export function MatchConfidence({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { word, value, suffix } = splitScore(visualText.matchConfidence.score);
  const shown = useCountUp(value, on, 650, 900);
  return (
    <svg
      key={run}
      className={`vis vis-match${on ? ' is-on' : ''}`}
      viewBox="0 0 640 360"
      role="img"
      aria-label={visualText.matchConfidence.score}
    >
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" className="vis-dot" />
        </pattern>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* impact burst behind the join */}
      <g transform="translate(320 176)">
        <g className="vis-match__burst">
          <path
            d="M0 -120 L22 -52 L84 -88 L52 -26 L124 -14 L54 14 L96 76 L26 46 L8 118 L-14 48 L-80 92 L-50 22 L-122 6 L-54 -20 L-90 -80 L-24 -50 Z"
            className="vis-match__burst-shape"
          />
          <path
            d="M0 -120 L22 -52 L84 -88 L52 -26 L124 -14 L54 14 L96 76 L26 46 L8 118 L-14 48 L-80 92 L-50 22 L-122 6 L-54 -20 L-90 -80 L-24 -50 Z"
            fill={`url(#${id}-dots)`}
            opacity="0.4"
          />
        </g>
      </g>

      {/* the link */}
      <path className="vis-match__link" d="M226 150 H414" filter={`url(#${id}-glow)`} />

      {/* LEFT: the retailer's messy listing (ink) */}
      <g transform="translate(130 176) rotate(-6)">
        <g className="vis-match__left">
          <rect x="-92" y="-118" width="190" height="244" className="vis-ink-shadow" />
          <path className="vis-paper vis-ink-stroke vis-ink-stroke--heavy" d="M-98 -124 L90 -120 L92 118 L-96 122 Z" />
          <g transform="translate(-74 -104)">
            <rect width="150" height="96" className="vis-match__photo" />
            <rect width="150" height="96" fill={`url(#${id}-dots)`} opacity="0.5" />
            <g transform="translate(14 20) rotate(-8 70 46) scale(0.9)">
              <path d={SHOE_UPPER} className="vis-match__shoe-messy" />
              <path d={SHOE_SOLE} className="vis-paper vis-ink-stroke" />
              <path d={SHOE_DETAIL} className="vis-ink-line" />
            </g>
          </g>
          <path className="vis-match__scrib" d="M-74 14 h120 M-74 34 h68 M-74 54 h104 M-74 74 h40 M-26 74 h46" />
          <path className="vis-match__strike" d="M-80 34 L0 30" />
          <path className="vis-match__redcircle" d="M30 66 C 60 56, 72 84, 44 92 C 16 98, 6 74, 34 64" />
          <path className="vis-match__scrib" d="M-74 96 h30" />
        </g>
      </g>

      {/* RIGHT: the clean catalog entry (System) */}
      <g transform="translate(512 176) rotate(3)">
        <g className="vis-match__right">
          <rect x="-96" y="-122" width="192" height="244" rx="8" className="vis-sys" filter={`url(#${id}-glow)`} />
          <path className="vis-corner" d="M-102 -106 V-128 H-80 M102 106 V128 H80" />
          <g transform="translate(-76 -104)">
            <rect width="152" height="96" rx="4" className="vis-match__plate" />
            <g transform="translate(6 14)">
              <path d={SHOE_UPPER} className="vis-match__shoe-clean" />
              <path d={SHOE_SOLE} className="vis-match__shoe-clean-sole" />
              <path d={SHOE_DETAIL} className="vis-match__shoe-clean-line" />
            </g>
          </g>
          {[14, 40, 66, 92].map((y, i) => (
            <g key={y}>
              <path className="vis-match__diamond" d={`M-72 ${y - 5} L-67 ${y} L-72 ${y + 5} L-77 ${y} Z`} />
              <rect x="-58" y={y - 4} width={[120, 96, 110, 78][i]} height="8" rx="3" className="vis-match__row" />
            </g>
          ))}
        </g>
      </g>

      {/* the readout: confidence ring */}
      <g transform="translate(320 176)">
        <g className="vis-match__ring">
          <circle r={R + 14} className="vis-sys" filter={`url(#${id}-glow)`} />
          <circle r={R} className="vis-match__track" />
          <circle
            r={R}
            className="vis-match__arc"
            transform="rotate(-90)"
            style={cssVars({ '--c': CIRC, '--end': CIRC * (1 - value / 100) })}
            strokeDasharray={CIRC}
          />
          <text y="12" textAnchor="middle" className="vis-match__num">
            {shown}
            {suffix}
          </text>
          <text y="-18" textAnchor="middle" className="vis-match__word">
            {word}
          </text>
        </g>
      </g>
    </svg>
  );
}
