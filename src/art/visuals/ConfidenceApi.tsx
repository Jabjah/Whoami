import { visualText } from '../../content';
import { SHOE_DETAIL, SHOE_SOLE, SHOE_UPPER, splitTwoLines } from './shapes';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './ConfidenceApi.css';

/** Input panels (left), the System node (centre) and the two outcome cards (right). */
const IN_Y = [116, 262, 408] as const;
const IN_X = 24;
const IN_W = 262;
const IN_H = 100;
/** How unique each signal is, out of 10 segments: GTIN and model strong, name weak. */
const STRENGTH = [10, 8, 3] as const;
const NODE = { x: 400, y: 262 } as const;
const CARD_X = 524;
const CARD_W = 406;
const CARD = [
  { y: 66, h: 172 },
  { y: 284, h: 216 },
] as const;
const RING_R = 54;
const RING_C = 2 * Math.PI * RING_R;
/** The share of the ring each case fills. */
const FILL = [1, 0.34] as const;
/** Variant trainers that a title alone cannot tell apart. */
const VARIANTS = ['#8b4fe0', '#1fb5b0', '#ff7a59', '#4b5675'] as const;

function Shoe({ cls }: { cls: string }) {
  return (
    <>
      <path d={SHOE_UPPER} className={`${cls} vis-ink-stroke`} />
      <path d={SHOE_SOLE} className="vis-paper vis-ink-stroke" />
      <path d={SHOE_DETAIL} className="vis-ink-line" />
    </>
  );
}

/** Cluster, the fix: three ID signals feed a match-confidence API; one case lands, one does not. */
export function ConfidenceApi({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { inputs, cases, label, check } = visualText.confidenceApi;
  return (
    <svg
      key={run}
      className={`vis vis-capi${on ? ' is-on' : ''}`}
      viewBox="0 0 950 520"
      role="img"
      aria-label={`${inputs.join(' + ')} → ${label}: ${cases.map(([c, v]) => `${c} ${v}`).join(', ')}`}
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
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.5" stopColor="#ffcf4a" />
          <stop offset="1" stopColor="#ffb547" />
        </linearGradient>
      </defs>

      {/* wires: inputs into the node, weighted by how unique each signal is */}
      {IN_Y.map((y, i) => {
        const x0 = IN_X + IN_W;
        const d = `M${x0} ${y} C${x0 + 60} ${y} ${NODE.x - 90} ${NODE.y + (i - 1) * 18} ${NODE.x - 58} ${NODE.y + (i - 1) * 18}`;
        return (
          <path
            key={i}
            d={d}
            pathLength={1}
            className={`vis-capi__wire${i === 2 ? ' vis-capi__wire--weak' : ''}`}
            style={cssVars({ '--d': `${620 + i * 90}ms`, '--w': i === 2 ? 3 : 7 })}
          />
        );
      })}

      {/* wires: node out to the two cases */}
      {CARD.map((c, i) => {
        const y1 = c.y + c.h / 2;
        const d = `M${NODE.x + 58} ${NODE.y} C${NODE.x + 100} ${NODE.y} ${CARD_X - 50} ${y1} ${CARD_X} ${y1}`;
        return (
          <path
            key={i}
            d={d}
            pathLength={1}
            className={`vis-capi__out vis-capi__out--${i === 0 ? 'gold' : 'amber'}`}
            style={cssVars({ '--d': `${1150 + i * 180}ms` })}
          />
        );
      })}

      {/* the three input signals */}
      {inputs.map((name, i) => {
        const y = IN_Y[i] ?? 0;
        const n = STRENGTH[i] ?? 0;
        const weak = n < 5;
        return (
          <g key={name}>
            <g className="vis-capi__in" style={cssVars({ '--d': `${i * 120}ms` })}>
              <rect x={IN_X} y={y - IN_H / 2} width={IN_W} height={IN_H} rx="8" className="vis-sys" filter={`url(#${id}-glow)`} />
              <path className="vis-capi__diamond" d={`M${IN_X + 22} ${y - 26} L${IN_X + 30} ${y - 18} L${IN_X + 22} ${y - 10} L${IN_X + 14} ${y - 18} Z`} />
              <text x={IN_X + 42} y={y - 9} className="vis-capi__name">
                {name}
              </text>
              {Array.from({ length: 10 }, (_, k) => (
                <rect
                  key={k}
                  x={IN_X + 18 + k * 23}
                  y={y + 12}
                  width="18"
                  height="22"
                  rx="3"
                  className={`vis-capi__seg${k < n ? (weak ? ' vis-capi__seg--weak' : ' vis-capi__seg--on') : ''}`}
                  style={cssVars({ '--d': `${320 + i * 120 + k * 45}ms` })}
                />
              ))}
            </g>
          </g>
        );
      })}

      {/* the real-GTIN check, pinned to the GTIN input */}
      <g transform={`translate(${IN_X + IN_W + 8} ${(IN_Y[0] ?? 0) - IN_H / 2 - 22}) rotate(-3)`}>
        <g className="vis-capi__check">
          <rect x={-(check.length * 12.4 + 50)} y="-20" width={check.length * 12.4 + 56} height="40" rx="20" className="vis-capi__check-bg" />
          <g transform={`translate(${-(check.length * 12.4 + 30)} 0)`}>
            <circle r="12" className="vis-capi__check-dot" />
            <path className="vis-capi__tick" d="M-6 0 L-2 4 L6 -5" />
          </g>
          <text x={-(check.length * 12.4 + 12)} y="7" className="vis-capi__check-txt">
            {check}
          </text>
        </g>
      </g>

      {/* the System node */}
      <g transform={`translate(${NODE.x} ${NODE.y})`}>
        <g className="vis-capi__node">
          <path className="vis-sys" d="M-30 -56 H30 L58 0 L30 56 H-30 L-58 0 Z" filter={`url(#${id}-glow)`} />
          <path className="vis-corner" d="M-62 -26 V-60 H-30 M62 26 V60 H30" />
          <path className="vis-sys-key" d="M-30 -20 L-4 0 M-30 0 H-4 M-30 20 L-4 0" />
          <path className="vis-capi__core" d="M10 -14 L24 0 L10 14 L-4 0 Z" />
        </g>
      </g>

      {/* the two cases */}
      {cases.map(([name = '', value = ''], i) => {
        const c = CARD[i] ?? { y: 0, h: 0 };
        const good = i === 0;
        const fill = FILL[i] ?? 0;
        const rx = CARD_X + CARD_W - 86;
        const ry = c.y + c.h / 2 + 4;
        return (
          <g key={name}>
            <g className="vis-capi__card" style={cssVars({ '--d': `${1350 + i * 200}ms` })}>
              <rect
                x={CARD_X}
                y={c.y}
                width={CARD_W}
                height={c.h}
                rx="10"
                className={`vis-sys vis-capi__card-bg${good ? ' vis-capi__card-bg--gold' : ' vis-capi__card-bg--amber'}`}
                filter={`url(#${id}-glow)`}
              />
              <text x={CARD_X + 22} y={c.y + 42} className="vis-capi__case">
                {name}
              </text>
              <path className="vis-capi__rule" d={`M${CARD_X + 22} ${c.y + 58} H${CARD_X + 236}`} />

              {/* what was matched */}
              {good ? (
                <g transform={`translate(${CARD_X + 36} ${c.y + 74})`}>
                  <g transform="scale(1.1)">
                    <Shoe cls="vis-capi__shoe" />
                  </g>
                  <g transform="translate(150 22)">
                    <circle r="16" className="vis-capi__ok" />
                    <path className="vis-capi__tick" d="M-8 0 L-2 6 L8 -6" />
                  </g>
                </g>
              ) : (
                <g transform={`translate(${CARD_X + 36} ${c.y + 76})`}>
                  {[...VARIANTS].reverse().map((col, r) => {
                    const k = VARIANTS.length - 1 - r;
                    return (
                    <g key={col} transform={`translate(${k * 46} ${44 - k * 16}) rotate(${k * 4 - 6} 70 40) scale(${0.8 - k * 0.04})`}>
                      <g className="vis-capi__variant" style={cssVars({ '--d': `${1750 + k * 110}ms`, '--dx': `${-k * 46}px`, '--dy': `${k * 16}px` })}>
                        <path d={SHOE_UPPER} fill={col} className="vis-ink-stroke" />
                        <path d={SHOE_SOLE} className="vis-paper vis-ink-stroke" />
                        <path d={SHOE_DETAIL} className="vis-ink-line" />
                      </g>
                    </g>
                    );
                  })}
                </g>
              )}

              {/* the ring */}
              <g transform={`translate(${rx} ${ry})`}>
                <circle r={RING_R} className="vis-capi__track" />
                <circle
                  r={RING_R}
                  transform="rotate(-90)"
                  className={`vis-capi__arc vis-capi__arc--${good ? 'gold' : 'amber'}`}
                  stroke={good ? `url(#${id}-gold)` : undefined}
                  strokeDasharray={RING_C}
                  style={cssVars({ '--c': RING_C, '--end': RING_C * (1 - fill), '--d': `${1500 + i * 200}ms` })}
                />
                <g className="vis-capi__val" style={cssVars({ '--d': `${good ? 2150 : 2050}ms` })}>
                  {good ? (
                    <text y="11" textAnchor="middle" className="vis-capi__num">
                      {value}
                    </text>
                  ) : (
                    splitTwoLines(value).map((line, k, all) => (
                      <text key={line} y={k * 24 - (all.length - 1) * 12 + 7} textAnchor="middle" className="vis-capi__warn">
                        {line}
                      </text>
                    ))
                  )}
                </g>
              </g>
            </g>
          </g>
        );
      })}

      {/* the label titles the rings */}
      <g className="vis-capi__label">
        <path className="vis-capi__diamond" d={`M${CARD_X + CARD_W - label.length * 13.2 - 22} 30 l8 8 -8 8 -8 -8 Z`} />
        <text x={CARD_X + CARD_W} y="46" textAnchor="end" className="vis-capi__title">
          {label}
        </text>
      </g>
    </svg>
  );
}
