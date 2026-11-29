import { visualText } from '../../content';
import { polar } from './shapes';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './VantageResult.css';

const BURST = { x: 596, y: 158 } as const;
/** The rise: from the "from" caption, bottom left, up into the burst. */
const RISE = 'M150 378 C250 374 330 326 424 238';
/** Heading of the rise at its end (from the last control point), in degrees. */
const HEAD_DEG = (Math.atan2(238 - 326, 424 - 330) * 180) / Math.PI;
/** Bar pairs on the stat chips, as [before, after]. */
const PAIRS = [
  [20, 120],
  [1, 8],
] as const;
const CHIP = { x: 420, w: 362, h: 60, y: [296, 368] } as const;
const BAR_MAX = 44;

/** A spiky comic burst: alternating outer and inner points on an ellipse. */
function burstPath(rx: number, ry: number, inner: number, spikes: number): string {
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i += 1) {
    const k = i % 2 === 0 ? 1 : inner;
    const wobble = i % 4 === 0 ? 1.06 : 1;
    const a = (i * 180) / spikes - 90;
    const [px, py] = polar(0, 0, 1, a);
    pts.push(`${(px * rx * k * wobble).toFixed(1)} ${(py * ry * k * wobble).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
}

/** Sunburst wedges behind the burst. */
function rays(r: number, n: number): string {
  const out: string[] = [];
  for (let i = 0; i < n; i += 1) {
    const a0 = (i * 360) / n;
    const [x0, y0] = polar(0, 0, r, a0);
    const [x1, y1] = polar(0, 0, r, a0 + 360 / n / 2);
    out.push(`M0 0 L${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)} Z`);
  }
  return out.join(' ');
}

function Sparkle({ x, y, s, d }: { x: number; y: number; s: number; d: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        className="vis-result__sparkle"
        style={cssVars({ '--d': `${d}ms` })}
        d="M0 -16 C2 -4 4 -2 16 0 C4 2 2 4 0 16 C-2 4 -4 2 -16 0 C-4 -2 -2 -4 0 -16 Z"
      />
    </g>
  );
}

/** Vantage chapter, the result: from zero to a big number, and the teams grew with it. */
export function VantageResult({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { from, to, lines } = visualText.vantageResult;
  const fromW = from.length * 17 + 36;
  return (
    <svg
      key={run}
      className={`vis vis-result${on ? ' is-on' : ''}`}
      viewBox="0 0 800 450"
      role="img"
      aria-label={`${from} → ${to}. ${lines.join('. ')}`}
    >
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" className="vis-dot" />
        </pattern>
        <radialGradient id={`${id}-burst`}>
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset="0.6" stopColor="#ffe36b" />
          <stop offset="1" stopColor="#ffb547" />
        </radialGradient>
        <clipPath id={`${id}-disc`}>
          <circle cx={BURST.x} cy={BURST.y} r="148" />
        </clipPath>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* sunburst and halftone */}
      <g className="vis-result__sky">
        <circle cx={BURST.x} cy={BURST.y} r="148" className="vis-result__sky-disc" />
        <g clipPath={`url(#${id}-disc)`}>
          <path transform={`translate(${BURST.x} ${BURST.y})`} d={rays(160, 20)} className="vis-result__rays" />
          <circle cx={BURST.x} cy={BURST.y} r="148" fill={`url(#${id}-dots)`} opacity="0.22" />
        </g>
      </g>

      {/* the burst and the number */}
      <g transform={`translate(${BURST.x} ${BURST.y})`}>
        <g className="vis-result__burst">
          <path d={burstPath(190, 134, 0.8, 18)} transform="translate(7 7)" className="vis-ink-shadow" />
          <path d={burstPath(190, 134, 0.8, 18)} fill={`url(#${id}-burst)`} className="vis-ink-stroke vis-ink-stroke--heavy" />
        </g>
      </g>
      {/* speed lines riding the rise */}
      <path className="vis-speed vis-result__speed" d="M96 330 L150 316 M128 300 L196 282 M232 262 L276 236 M196 352 L232 344" />

      {/* the rise: drawn from zero up into the burst */}
      <path d={RISE} pathLength={1} className="vis-result__rise-ink" />
      <path d={RISE} pathLength={1} className="vis-result__rise" />
      <path d={RISE} pathLength={1} className="vis-result__rise-hi" />
      <g transform={`translate(424 238) rotate(${HEAD_DEG.toFixed(1)})`}>
        <g className="vis-result__head">
          <path d="M54 0 L-8 -40 L2 0 L-8 40 Z" className="vis-result__head-fill vis-ink-stroke vis-ink-stroke--heavy" />
        </g>
      </g>

      <g transform={`translate(${BURST.x + 14} ${BURST.y})`}>
        <g className="vis-result__to">
          <text y="44" x="6" textAnchor="middle" className="vis-result__to-shadow">
            {to}
          </text>
          <text y="38" textAnchor="middle" className="vis-result__to-txt">
            {to}
          </text>
        </g>
      </g>
      <Sparkle x={378} y={92} s={1.3} d={1500} />
      <Sparkle x={300} y={150} s={0.9} d={1620} />
      <Sparkle x={402} y={30} s={0.8} d={1700} />

      {/* where it started */}
      <g transform="translate(108 390) rotate(-4)">
        <g className="vis-result__from">
          <rect x={-fromW / 2 + 5} y="-24" width={fromW} height="50" className="vis-ink-shadow" />
          <rect x={-fromW / 2} y="-29" width={fromW} height="50" className="vis-caption" />
          <text y="9" textAnchor="middle" className="vis-caption__txt vis-result__from-txt">
            {from}
          </text>
        </g>
      </g>

      {/* the teams grew too: System stat chips with bar pairs */}
      {lines.map((line, i) => {
        const cy = CHIP.y[i] ?? 0;
        const [a, b] = PAIRS[i] ?? [1, 1];
        const base = cy + CHIP.h - 10;
        const bx = CHIP.x + CHIP.w - 62;
        const chipMs = 1800 + i * 160;
        return (
          <g key={line} className="vis-result__chip" style={cssVars({ '--d': `${chipMs}ms` })}>
            <rect x={CHIP.x} y={cy} width={CHIP.w} height={CHIP.h} rx="6" className="vis-sys" filter={`url(#${id}-glow)`} />
            <path className="vis-result__pip" d={`M${CHIP.x + 20} ${cy + 22} L${CHIP.x + 28} ${cy + 30} L${CHIP.x + 20} ${cy + 38} L${CHIP.x + 12} ${cy + 30} Z`} />
            <text x={CHIP.x + 40} y={cy + 38} className="vis-result__stat">
              {line}
            </text>
            <path className="vis-result__axis" d={`M${bx - 6} ${base} H${bx + 50}`} />
            <rect
              x={bx}
              y={base - (BAR_MAX * a) / b}
              width="18"
              height={(BAR_MAX * a) / b}
              className="vis-result__bar"
              style={cssVars({ '--d': `${chipMs + 250}ms` })}
            />
            <rect
              x={bx + 28}
              y={base - BAR_MAX}
              width="18"
              height={BAR_MAX}
              className="vis-result__bar vis-result__bar--hi"
              filter={`url(#${id}-glow)`}
              style={cssVars({ '--d': `${chipMs + 420}ms` })}
            />
          </g>
        );
      })}
    </svg>
  );
}
