import { visualText } from '../../content';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './ClusterResult.css';

/** Gauge plates (left) and the comic panel (right). */
const PLATE_X = [24, 292] as const;
const PLATE_W = 250;
const PLATE_Y = 128;
const PLATE_H = 350;
const G_CY = 292;
const G_R = 92;
/** Where each needle starts and where it lands (share of the dial). No numbers: the shape is the message. */
const FROM = 0.14;
const TO = [0.86, 0.92] as const;
const PANEL = { x: 588, y: 16, w: 344, h: 488 } as const;

/** Upper half-circle from left to right, centred on the origin. */
const ARC = `M${-G_R} 0 A${G_R} ${G_R} 0 0 1 ${G_R} 0`;

function deg(v: number): number {
  return 180 + 180 * v;
}

/** Cluster, the result: both dials sweep up; across the table, a handshake. */
export function ClusterResult({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { gauges, partner, caption } = visualText.clusterResult;
  return (
    <svg
      key={run}
      className={`vis vis-cres${on ? ' is-on' : ''}`}
      viewBox="0 0 950 520"
      role="img"
      aria-label={`${gauges.join(' ↑, ')} ↑. ${partner}: ${caption}`}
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
        <linearGradient id={`${id}-arc`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3cc7ef" />
          <stop offset="0.55" stopColor="#7fe9ff" />
          <stop offset="1" stopColor="#ffcf4a" />
        </linearGradient>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#ff7a59" />
          <stop offset="0.5" stopColor="#ff9a4f" />
          <stop offset="1" stopColor="#ffd84a" />
        </linearGradient>
        <clipPath id={`${id}-panel`}>
          <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} />
        </clipPath>
      </defs>

      {/* the "up" flourish: a fat swoosh rising over both dials */}
      <g className="vis-cres__up">
        <path className="vis-cres__swoosh-shadow" d="M30 112 C150 104 300 86 470 34" />
        <path className="vis-cres__swoosh" d="M24 106 C150 98 300 80 466 28" pathLength={1} />
        <path className="vis-cres__swoosh-hi" d="M60 101 C170 94 300 77 440 36" />
      </g>
      <g transform="translate(486 22) rotate(-17)">
        <g className="vis-cres__head">
          <path className="vis-cres__arrowhead vis-ink-stroke" d="M-30 -26 L22 0 L-30 26 L-18 0 Z" />
        </g>
      </g>
      <g className="vis-cres__speed">
        <path className="vis-speed" d="M512 66 L548 54 M506 86 L540 80 M520 104 L548 100" />
      </g>

      {/* the two dials */}
      {gauges.map((name, i) => {
        const px = PLATE_X[i] ?? 0;
        const cx = px + PLATE_W / 2;
        const to = TO[i] ?? 0.9;
        const d = `${i * 160}ms`;
        return (
          <g key={name}>
            <g className="vis-cres__plate" style={cssVars({ '--d': d })}>
              <rect x={px} y={PLATE_Y} width={PLATE_W} height={PLATE_H} rx="10" className="vis-sys" filter={`url(#${id}-glow)`} />
              <path className="vis-corner" d={`M${px - 6} ${PLATE_Y + 20} V${PLATE_Y - 6} H${px + 20} M${px + PLATE_W + 6} ${PLATE_Y + PLATE_H - 20} V${PLATE_Y + PLATE_H + 6} H${px + PLATE_W - 20}`} />
            </g>
            <g transform={`translate(${cx} ${G_CY})`}>
              {/* ticks */}
              {Array.from({ length: 11 }, (_, k) => {
                const a = ((180 + k * 18) * Math.PI) / 180;
                const r0 = k % 5 === 0 ? G_R + 18 : G_R + 22;
                return (
                  <path
                    key={k}
                    className={`vis-cres__tick${k >= 8 ? ' vis-cres__tick--hi' : ''}`}
                    d={`M${Math.cos(a) * r0} ${Math.sin(a) * r0} L${Math.cos(a) * (G_R + 30)} ${Math.sin(a) * (G_R + 30)}`}
                  />
                );
              })}
              <path d={ARC} className="vis-cres__track" />
              <path
                d={ARC}
                pathLength={1}
                stroke={`url(#${id}-arc)`}
                className="vis-cres__arc"
                style={cssVars({ '--start': 1 - FROM, '--over': 1 - Math.min(1, to + 0.06), '--end': 1 - to, '--d': `${450 + i * 160}ms` })}
              />
              <g
                className="vis-cres__needle"
                style={cssVars({
                  '--a0': `${deg(FROM)}deg`,
                  '--a2': `${deg(Math.min(1, to + 0.06))}deg`,
                  '--a1': `${deg(to)}deg`,
                  '--d': `${450 + i * 160}ms`,
                })}
              >
                <path className="vis-cres__needle-shape" d={`M-8 -6 L${G_R - 14} 0 L-8 6 Z`} />
              </g>
              <circle r="13" className="vis-cres__hub" />
              <circle r="5" className="vis-cres__hub-dot" />
              {/* pow at the needle tip */}
              <g transform={`rotate(${deg(to)}) translate(${G_R + 44} 0) rotate(${-deg(to)})`}>
                <g className="vis-cres__pow" style={cssVars({ '--d': `${1350 + i * 160}ms` })}>
                  <path className="vis-cres__pow-shape vis-ink-stroke vis-ink-stroke--thin" d="M0 -16 L4 -5 L15 -8 L8 1 L16 9 L4 7 L2 17 L-4 7 L-15 10 L-8 1 L-15 -8 L-4 -5 Z" />
                </g>
              </g>
              <text y="62" textAnchor="middle" className="vis-cres__name">
                {name}
              </text>
              {/* a tidy, empty readout window: room for a figure later */}
              <rect x="-74" y="82" width="148" height="46" rx="6" className="vis-cres__slot" />
            </g>
          </g>
        );
      })}

      {/* RIGHT: the comic panel, a handshake over the table */}
      <g className="vis-cres__panel">
        <rect x={PANEL.x + 8} y={PANEL.y + 8} width={PANEL.w} height={PANEL.h} className="vis-ink-shadow" />
        <g clipPath={`url(#${id}-panel)`}>
          <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} fill={`url(#${id}-sky)`} />
          <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} fill={`url(#${id}-dots)`} opacity="0.22" />
          {/* radiating lines behind the clasp */}
          <path
            className="vis-cres__rays"
            d="M760 286 L600 120 M760 286 L700 60 M760 286 L820 60 M760 286 L930 130 M760 286 L940 240 M760 286 L580 230"
          />
          {/* the table and the document */}
          <path className="vis-cres__table vis-ink-stroke" d={`M${PANEL.x - 4} 400 L${PANEL.x + PANEL.w + 4} 392 L${PANEL.x + PANEL.w + 4} 510 L${PANEL.x - 4} 510 Z`} />
          <path className="vis-cres__table-edge" d={`M${PANEL.x} 412 L${PANEL.x + PANEL.w} 404`} />
          <g transform="translate(836 440) rotate(-5)">
            <path className="vis-ink-shadow" d="M-70 -30 L74 -36 L84 36 L-76 40 Z" transform="translate(4 4)" />
            <path className="vis-paper vis-ink-stroke" d="M-70 -30 L74 -36 L84 36 L-76 40 Z" />
            <path className="vis-cres__doc-lines" d="M-54 -16 H52 M-56 -2 H40 M-56 12 H22" />
            {/* The talks did not close: an empty signature line, not a signature. */}
            <path className="vis-cres__doc-lines" strokeDasharray="5 5" d="M10 26 H62" />
          </g>
          <g transform="translate(700 470) rotate(-22)">
            <rect x="-38" y="-5" width="76" height="10" rx="5" className="vis-cres__pen vis-ink-stroke vis-ink-stroke--thin" />
            <path className="vis-ink-fill" d="M38 -5 L50 0 L38 5 Z" />
          </g>

          {/* the handshake */}
          <g className="vis-cres__shake">
            <g className="vis-cres__arm-l">
              <path className="vis-cres__sleeve-l vis-ink-stroke" d="M570 352 L684 268 L714 314 L570 420 Z" />
              <path className="vis-paper vis-ink-stroke" d="M680 262 L698 250 L730 300 L710 316 Z" />
              <path className="vis-cres__skin-a vis-ink-stroke" d="M696 254 C726 236 772 232 806 244 C820 250 818 276 802 284 C772 298 742 306 720 304 Z" />
            </g>
            <g className="vis-cres__arm-r">
              <path className="vis-cres__sleeve-r vis-ink-stroke" d="M950 352 L836 268 L806 314 L950 420 Z" />
              <path className="vis-paper vis-ink-stroke" d="M840 262 L822 250 L790 300 L810 316 Z" />
              <path className="vis-cres__skin-b vis-ink-stroke" d="M826 252 C800 238 758 238 732 252 C716 262 718 284 734 292 C758 304 790 304 808 304 Z" />
              <path className="vis-cres__knuckle" d="M748 256 C744 270 744 282 750 292 M764 252 C760 268 760 284 766 296 M780 250 C776 266 776 284 782 298" />
            </g>
            {/* the left hand's thumb, over the top */}
            <g className="vis-cres__arm-l">
              <path className="vis-cres__skin-a vis-ink-stroke" d="M790 252 C778 236 752 230 734 238 C730 244 744 248 760 250 C772 252 782 256 790 258 Z" />
            </g>
          </g>
          {/* shake marks */}
          <g className="vis-cres__marks">
            <path className="vis-ink-line vis-ink-line--heavy" d="M736 214 C746 206 766 206 776 214 M726 196 C744 182 768 182 786 196" />
            <path className="vis-ink-line vis-ink-line--heavy" d="M736 342 C746 350 766 350 776 342" />
          </g>
          {/* sparkles */}
          {[
            [636, 180, 0.9],
            [898, 200, 1.1],
            [904, 330, 0.7],
          ].map(([x, y, s], k) => (
            <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
              <g className="vis-cres__spark" style={cssVars({ '--d': `${1700 + k * 120}ms` })}>
                <path className="vis-cres__spark-shape vis-ink-stroke vis-ink-stroke--thin" d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z" />
              </g>
            </g>
          ))}
        </g>
        <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} className="vis-cres__frame" />
      </g>

      {/* the banner across the top of the panel */}
      <g transform={`translate(${PANEL.x + PANEL.w / 2} 86) rotate(-3)`}>
        <g className="vis-cres__banner">
          <path className="vis-cres__ribbon-tail vis-ink-stroke" d="M-150 -16 L-182 -16 L-166 6 L-182 28 L-130 28 Z" />
          <path className="vis-cres__ribbon-tail vis-ink-stroke" d="M150 -16 L182 -16 L166 6 L182 28 L130 28 Z" />
          <path className="vis-cres__ribbon vis-ink-stroke vis-ink-stroke--heavy" d="M-140 -34 L140 -34 L140 20 L-140 20 Z" />
          <text y="4" textAnchor="middle" className="vis-cres__partner">
            {partner}
          </text>
        </g>
      </g>

      {/* the caption */}
      <g transform={`translate(${PANEL.x - 22} 470) rotate(-2)`}>
        <g className="vis-cres__cap">
          <rect x="0" y="-24" width={caption.length * 12.5 + 34} height="46" className="vis-caption" />
          <text x={(caption.length * 12.5 + 34) / 2} y="9" textAnchor="middle" className="vis-caption__txt vis-cres__cap-txt">
            {caption}
          </text>
        </g>
      </g>
    </svg>
  );
}
