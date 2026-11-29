import { visualText } from '../../content';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';

const COLS = [110, 320, 530] as const;
const GATE_X = 320;
const AGENTS = [150, 214, 278] as const;
const ORIGIN_X = 140;
const ORIGIN_Y = [128, 168, 208, 248, 288] as const;
/** Card → final resting place. Survivors land in a rank slot; rejects bounce off the gate. */
const FINAL: ReadonlyArray<{ x: number; y: number; rank: number }> = [
  { x: 480, y: 194, rank: 2 },
  { x: 244, y: 262, rank: 0 },
  { x: 480, y: 138, rank: 1 },
  { x: 232, y: 314, rank: 0 },
  { x: 480, y: 250, rank: 3 },
];
const SLOTS = [138, 194, 250] as const;
const BAR_W = [86, 64, 48] as const;

function Card({ hot }: { hot?: boolean }) {
  return (
    <>
      <rect x="-30" y="-17" width="60" height="34" rx="4" className={`vis-pipe__card${hot ? ' vis-pipe__card--hot' : ''}`} />
      <path className="vis-pipe__card-bars" d="M-21 9 V3 M-15 9 V-2 M-9 9 V-7" />
      <rect x="-2" y="-8" width="24" height="5" rx="2" className="vis-pipe__card-line" />
      <rect x="-2" y="2" width="16" height="5" rx="2" className="vis-pipe__card-line vis-pipe__card-line--dim" />
    </>
  );
}

/** Chapter 3, beat 2: analysts propose → validator checks → judge ranks a top three. */
export function InsightPipeline({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { stages, verbs } = visualText.insightPipeline;
  return (
    <svg
      key={run}
      className={`vis vis-pipe${on ? ' is-on' : ''}`}
      viewBox="0 0 640 360"
      role="img"
      aria-label={stages.map((s, i) => `${s} ${verbs[i] ?? ''}`).join(' → ')}
    >
      <defs>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0 H0 V20" fill="none" stroke="#7fe9ff" strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
      </defs>

      {/* the HUD screen */}
      <rect x="6" y="6" width="628" height="348" rx="8" className="vis-sys vis-pipe__screen" filter={`url(#${id}-glow)`} />
      <rect x="6" y="6" width="628" height="348" rx="8" fill={`url(#${id}-grid)`} />
      <path className="vis-corner" d="M0 24 V0 H24 M640 336 V360 H616" />

      {/* headers */}
      {stages.map((s, i) => (
        <g key={s} transform={`translate(${COLS[i] ?? 0} 0)`}>
          <text y="44" textAnchor="middle" className={`vis-pipe__stage${i === 2 ? ' vis-pipe__stage--gold' : ''}`}>
            {s}
          </text>
          <text y="70" textAnchor="middle" className="vis-pipe__verb">
            {verbs[i]}
          </text>
        </g>
      ))}
      <path className="vis-pipe__rule" d="M24 86 H616" />
      <path className="vis-pipe__chev" d="M206 38 L218 50 L206 62 M416 38 L428 50 L416 62" />

      {/* flow guides */}
      <path className="vis-pipe__guide" d="M176 208 H288 M352 208 C 390 208, 404 194, 440 194" />

      {/* analysts */}
      {AGENTS.map((y, i) => (
        <g key={y} transform={`translate(58 ${y})`}>
          <g className="vis-pipe__agent" style={cssVars({ '--d': `${i * 80}ms` })}>
            <path className="vis-pipe__antenna" d="M0 -20 V-28" />
            <circle cy="-30" r="3" className="vis-pipe__led" />
            <rect x="-20" y="-20" width="40" height="34" rx="9" className="vis-pipe__head" />
            <circle cx="-7" cy="-4" r="3.5" className="vis-pipe__eye" />
            <circle cx="7" cy="-4" r="3.5" className="vis-pipe__eye" />
            <path className="vis-pipe__mouth" d="M-6 6 H6" />
          </g>
        </g>
      ))}

      {/* where each insight was proposed */}
      {ORIGIN_Y.map((y) => (
        <rect key={y} x={ORIGIN_X - 30} y={y - 17} width="60" height="34" rx="4" className="vis-pipe__ghost" />
      ))}
      <path className="vis-pipe__guide" d="M84 150 H106 M84 214 H106 M84 278 H106" />

      {/* validator gate */}
      <g className="vis-pipe__gate">
        <rect x={GATE_X - 30} y="100" width="60" height="214" rx="6" className="vis-pipe__gate-frame" />
        <path className="vis-pipe__gate-bars" d={`M${GATE_X - 14} 108 V306 M${GATE_X} 108 V306 M${GATE_X + 14} 108 V306`} />
        <path className="vis-pipe__scan" d={`M${GATE_X - 30} 208 H${GATE_X + 30}`} filter={`url(#${id}-glow)`} />
        <g transform={`translate(${GATE_X} 100)`}>
          <path className="vis-pipe__shield" d="M0 -12 L14 -7 V3 C14 11 7 16 0 19 C-7 16 -14 11 -14 3 V-7 Z" />
          <path className="vis-pipe__tick" d="M-6 2 L-1 7 L7 -3" />
        </g>
      </g>

      {/* judge: rank slots */}
      {SLOTS.map((y, i) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <rect x="440" y="-24" width="176" height="48" rx="6" className={`vis-pipe__slot${i === 0 ? ' vis-pipe__slot--gold' : ''}`} />
          <rect
            x="518"
            y="-4"
            width={BAR_W[i]}
            height="8"
            rx="3"
            className={`vis-pipe__score${i === 0 ? ' vis-pipe__score--gold' : ''}`}
            style={cssVars({ '--d': `${1750 + i * 90}ms` })}
          />
          <g transform="translate(604 -14)">
            {Array.from({ length: 3 - i }, (_, k) => (
              <path key={k} className={`vis-pipe__pip${i === 0 ? ' vis-pipe__pip--gold' : ''}`} d={`M${-k * 11} -4 L${-k * 11 + 4} 0 L${-k * 11} 4 L${-k * 11 - 4} 0 Z`} />
            ))}
          </g>
        </g>
      ))}

      {/* the insight cards */}
      {FINAL.map((f, i) => {
        const oy = ORIGIN_Y[i] ?? 200;
        const gateY = 208 + (oy - 208) * 0.25;
        return (
          <g key={i} transform={`translate(${f.x} ${f.y})`}>
            <g
              className={`vis-pipe__item ${f.rank ? 'vis-pipe__item--pass' : 'vis-pipe__item--fail'}`}
              style={cssVars({
                '--ax': `${ORIGIN_X - f.x}px`,
                '--ay': `${oy - f.y}px`,
                '--gx': `${GATE_X - f.x}px`,
                '--gy': `${gateY - f.y}px`,
                '--d': `${i * 110}ms`,
              })}
            >
              <Card hot={f.rank === 1} />
              {f.rank === 0 && (
                <g className="vis-pipe__x">
                  <rect x="-30" y="-17" width="60" height="34" rx="4" className="vis-pipe__x-frame" />
                  <circle cx="30" cy="-17" r="10" className="vis-pipe__x-bg" />
                  <path className="vis-pipe__x-mark" d="M25 -22 L35 -12 M35 -22 L25 -12" />
                </g>
              )}
            </g>
          </g>
        );
      })}
    </svg>
  );
}
