import { useEffect, useId, useState, type CSSProperties } from 'react';
import { visualText } from '../../content';
import './visuals.css';

export interface VisualProps {
  active: boolean;
}

/* ---------------------------------------------------------------- shared helpers
 * Every visual: base CSS = the finished frame; keyframes (only under
 * prefers-reduced-motion: no-preference) play from the "before" pose. While not
 * `on`, animations are paused at their first frame. `run` changes each time the
 * visual becomes active, so keying the <svg> on it replays from the start.
 */
export function useVisualRun(active: boolean): { on: boolean; run: number } {
  const [run, setRun] = useState(0);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!active) {
      setOn(false);
      return;
    }
    setRun((r) => r + 1);
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setOn(true));
    });
    // rAF never fires in background tabs and some headless renders: start anyway,
    // so the animation still plays through to its finished frame.
    const fallback = window.setTimeout(() => setOn(true), 120);
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
      window.clearTimeout(fallback);
    };
  }, [active]);
  return { on: active && on, run };
}

/** A per-instance id prefix that is safe inside `url(#...)`. */
export function useSvgId(): string {
  return `v${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

/** Shorthand for inline CSS custom properties. */
export function cssVars(vars: Record<string, string | number>): CSSProperties {
  return vars as CSSProperties;
}

/* ---------------------------------------------------------------- SlideBuilder */

function CsvSheet({ label, tilt }: { label: string; tilt: number }) {
  return (
    <g>
      <rect x="4" y="5" width="128" height="104" rx="3" className="vis-ink-shadow" />
      <path className="vis-paper" d="M0 2 L122 0 L128 6 L127 104 L2 106 Z" />
      <rect x="2" y="2" width="124" height="20" className="vis-slide__head" />
      <path className="vis-slide__grid" d="M2 22 H126 M2 43 H126 M2 64 H126 M2 85 H126 M38 2 V105 M74 2 V105" />
      <path className="vis-slide__scrib" d="M9 33 h18 M45 33 h20 M82 33 h30 M9 54 h22 M45 54 h14 M82 54 h26 M9 75 h16 M45 75 h22 M82 75 h32 M9 96 h20 M45 96 h18 M82 96 h22" />
      <path className="vis-paper-line" d="M0 2 L122 0 L128 6 L127 104 L2 106 Z" />
      <path className="vis-slide__dog" d="M122 0 L122 6 L128 6" />
      <g transform={`translate(${tilt > 0 ? 66 : 10} -16) rotate(${tilt})`}>
        <rect width="56" height="26" className="vis-caption" />
        <text x="28" y="21" className="vis-caption__txt" textAnchor="middle">
          {label}
        </text>
      </g>
    </g>
  );
}

/** Chapter 1: two CSVs go into the machine, one finished slide comes out. Days became minutes. */
export function SlideBuilder({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { inputs, output } = visualText.slideBuilder;
  const bars = [46, 62, 38, 104, 54];
  return (
    <svg
      key={run}
      className={`vis vis-slide${on ? ' is-on' : ''}`}
      viewBox="0 0 640 360"
      role="img"
      aria-label={`${inputs.join(' + ')} → ${output}`}
    >
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" className="vis-dot" />
        </pattern>
        <radialGradient id={`${id}-burst`}>
          <stop offset="0" stopColor="#fff7c2" />
          <stop offset="0.55" stopColor="#ffd84a" />
          <stop offset="1" stopColor="#ff7a59" />
        </radialGradient>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* backdrop: sun disc + halftone */}
      <circle cx="492" cy="190" r="150" className="vis-sun" />
      <circle cx="492" cy="190" r="150" fill={`url(#${id}-dots)`} opacity="0.35" />

      {/* speed lines behind the sheets */}
      <g className="vis-slide__speed">
        <path className="vis-speed" d="M6 112 H58 M14 136 H50 M4 238 H46 M16 262 H48" />
      </g>

      {/* the two CSV sheets slide in and together */}
      {inputs.map((label, i) => (
        <g key={i} transform={i === 0 ? 'translate(74 68) rotate(-7) scale(0.92)' : 'translate(62 180) rotate(5) scale(0.92)'}>
          <g className="vis-slide__csv" style={cssVars({ '--dx': '-120px', '--dy': i === 0 ? '-40px' : '40px', '--d': `${i * 90}ms` })}>
            <CsvSheet label={label} tilt={i === 0 ? 5 : -4} />
          </g>
        </g>
      ))}

      {/* the machine: a System node with a spark */}
      <g transform="translate(258 188)">
        <g className="vis-slide__spark">
          <path
            d="M0 -74 L14 -30 L58 -48 L32 -10 L74 8 L30 20 L46 62 L8 34 L-10 76 L-18 32 L-62 50 L-34 12 L-74 -6 L-32 -20 L-50 -62 L-12 -32 Z"
            fill={`url(#${id}-burst)`}
            className="vis-ink-stroke"
          />
        </g>
        <g className="vis-slide__core">
          <path className="vis-sys" d="M-34 -34 H34 L44 -24 V34 H-34 L-44 24 V-24 Z" filter={`url(#${id}-glow)`} />
          <path className="vis-sys-key" d="M-24 -10 L-8 0 L-24 10 M-2 0 H24" />
          <path className="vis-corner" d="M-48 -26 V-38 H-36 M48 26 V38 H36" />
        </g>
      </g>

      {/* clock: hands spin backwards */}
      <g transform="translate(258 62)">
        <circle r="30" className="vis-paper vis-ink-stroke" />
        <path className="vis-clock__ticks" d="M0 -24 V-19 M24 0 H19 M0 24 V19 M-24 0 H-19" />
        <g className="vis-clock__min">
          <path className="vis-clock__hand" d="M0 4 V-20" />
        </g>
        <g className="vis-clock__hr">
          <path className="vis-clock__hand vis-clock__hand--hr" d="M0 3 L12 -8" />
        </g>
        <circle r="3.5" className="vis-ink-fill" />
        <path className="vis-clock__rewind" d="M-40 -16 A 44 44 0 0 1 -8 -43" />
        <path className="vis-clock__rewind-head" d="M-46 -26 L-41 -13 L-30 -21" />
      </g>

      {/* the finished slide */}
      <g transform="translate(490 198) scale(0.9)">
        <g className="vis-slide__out">
          <g transform="rotate(2)">
            <rect x="-126" y="-84" width="262" height="178" className="vis-ink-shadow" />
            <rect x="-132" y="-90" width="262" height="178" className="vis-paper vis-ink-stroke vis-ink-stroke--heavy" />
            <rect x="-114" y="-74" width="118" height="12" rx="2" className="vis-ink-fill" />
            <rect x="-114" y="-54" width="72" height="7" rx="2" className="vis-slide__sub" />
            <path className="vis-slide__axis" d="M-108 66 H40" />
            {bars.map((h, i) => (
              <rect
                key={i}
                x={-102 + i * 28}
                y={64 - h}
                width="20"
                height={h}
                className={`vis-slide__bar${i === 3 ? ' vis-slide__bar--hi' : ''}`}
                style={cssVars({ '--d': `${900 + i * 60}ms` })}
              />
            ))}
            {/* insight call-out pointing at the tall bar */}
            <g className="vis-slide__insight">
              <path className="vis-slide__pointer" d="M8 -46 C 30 -62, 52 -62, 62 -50" />
              <g transform="translate(86 -6)">
                <path
                  d="M0 -36 L9 -12 L34 -12 L14 3 L22 28 L0 13 L-22 28 L-14 3 L-34 -12 L-9 -12 Z"
                  className="vis-slide__star"
                  filter={`url(#${id}-glow)`}
                />
              </g>
              <rect x="56" y="34" width="62" height="8" rx="2" className="vis-ink-fill" />
              <rect x="56" y="48" width="44" height="8" rx="2" className="vis-slide__sub" />
            </g>
          </g>
          <g transform="translate(-118 -110) rotate(-3)">
            <rect width="92" height="34" className="vis-caption" />
            <text x="46" y="26" textAnchor="middle" className="vis-caption__txt vis-caption__txt--lg">
              {output}
            </text>
          </g>
        </g>
      </g>
    </svg>
  );
}
