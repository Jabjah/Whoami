import type { ReactNode } from 'react';
import { visualText } from '../../content';
import { polar, splitTwoLines } from './shapes';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './PlatformLoop.css';

/** The loop: a rounded rectangle through the four station centres, run clockwise from the top-left. */
const TRACK = 'M220 115 H580 A60 60 0 0 1 640 175 V275 A60 60 0 0 1 580 335 H220 A60 60 0 0 1 160 275 V175 A60 60 0 0 1 220 115 Z';
const PULSE_START = 300;
/** The intro pulse spends the same time on every leg, so each station wakes 1.5s after the last. */
const LEG_MS = 1500;
const LOOP_MS = LEG_MS * 4;
/** Station centres, clockwise from the top-left. The pulse timing lives in PlatformLoop.css. */
const STATIONS = [
  { x: 160, y: 115 },
  { x: 640, y: 115 },
  { x: 640, y: 335 },
  { x: 160, y: 335 },
] as const;
const PANEL_W = 240;
const PANEL_H = 160;
const at = (i: number) => PULSE_START + i * LEG_MS;

/** 1. Catalog cards and an attribution stream flow into the store. */
function IconIntake({ t }: { t: number }) {
  return (
    <g>
      {[0, 1, 2].map((k) => (
        <g key={k} transform={`translate(${-84 + k * 15} ${-34 + k * 8})`}>
          <g className="vis-loop__in-card" style={cssVars({ '--d': `${t - 200 + k * 90}ms` })}>
            <rect x="-17" y="-22" width="34" height="44" rx="3" className="vis-loop__card" />
            <ellipse cx="0" cy="-7" rx="10" ry="7" className="vis-loop__blob" />
            <rect x="-10" y="7" width="20" height="4" rx="2" className="vis-loop__line" />
            <rect x="-10" y="14" width="12" height="4" rx="2" className="vis-loop__line vis-loop__line--dim" />
          </g>
        </g>
      ))}
      <path className="vis-loop__arrow" d="M-40 -22 H-16 M-23 -29 L-16 -22 L-23 -15" />
      {/* the store */}
      <g transform="translate(16 -24)">
        <path className="vis-loop__db" d="M-20 -20 V20 A20 7 0 0 0 20 20 V-20" />
        <ellipse cx="0" cy="-20" rx="20" ry="7" className="vis-loop__db" />
        <path className="vis-loop__db-band" d="M-20 -4 A20 7 0 0 0 20 -4 M-20 9 A20 7 0 0 0 20 9" />
      </g>
      {/* attribution events streaming in */}
      <path className="vis-loop__stream-guide" d="M110 -54 C84 -54 76 -24 44 -24" />
      <path className="vis-loop__stream" d="M110 -54 C84 -54 76 -24 44 -24" style={cssVars({ '--d': `${t - 300}ms` })} />
      <path className="vis-loop__arrow vis-loop__arrow--gold" d="M51 -31 L44 -24 L51 -17" />
      <path className="vis-loop__stream-guide" d="M110 2 C84 2 76 -18 50 -18" />
    </g>
  );
}

/** 2. A fresh dashboard: tiles and a rising line. */
function IconDashboard({ t }: { t: number }) {
  return (
    <g>
      <rect x="-96" y="-66" width="192" height="86" rx="5" className="vis-loop__card" />
      <path className="vis-loop__rule" d="M-96 -52 H96" />
      <circle cx="-86" cy="-59" r="2.5" className="vis-loop__dot" />
      <circle cx="-78" cy="-59" r="2.5" className="vis-loop__dot" />
      <circle cx="84" cy="-59" r="3.5" className="vis-loop__live" />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x={-86 + k * 40} y="-44" width="34" height="20" rx="3" className="vis-loop__tile" />
          <rect x={-81 + k * 40} y="-36" width={[20, 14, 24][k]} height="5" rx="2" className="vis-loop__line" />
        </g>
      ))}
      <path className="vis-loop__axis" d="M-86 12 H86" />
      <path
        className="vis-loop__spark"
        pathLength={1}
        style={cssVars({ '--d': `${t - 80}ms` })}
        d="M-84 8 L-60 0 L-38 4 L-14 -8 L10 -4 L34 -16 L58 -12 L84 -30"
      />
      <path className="vis-loop__spark-tip" d="M78 -30 H86 V-22" />
      <g transform="translate(96 -66)">
        <path
          className="vis-loop__fresh"
          style={cssVars({ '--d': `${t + 220}ms` })}
          d="M0 -13 L3.5 -3.5 L13 0 L3.5 3.5 L0 13 L-3.5 3.5 L-13 0 L-3.5 -3.5 Z"
        />
      </g>
    </g>
  );
}

/** 3. One publish fans out to every ad server; each one confirms. */
function IconPublish({ t }: { t: number }) {
  const ends = [-58, -34, -10, 14] as const;
  return (
    <g>
      {ends.map((y, k) => (
        <path
          key={y}
          className="vis-loop__fan"
          pathLength={1}
          style={cssVars({ '--d': `${t - 60 + k * 50}ms` })}
          d={`M-62 -22 C-20 -22 -10 ${y} 26 ${y}`}
        />
      ))}
      <g transform="translate(-80 -22)">
        <path className="vis-loop__hex" d="M0 -21 L18 -10.5 V10.5 L0 21 L-18 10.5 V-10.5 Z" />
        <path className="vis-loop__hex-arrow" d="M0 9 V-9 M-7 -2 L0 -9 L7 -2" />
      </g>
      {ends.map((y, k) => (
        <g key={y}>
          <rect x="28" y={y - 9} width="46" height="18" rx="3" className="vis-loop__server" />
          <path className="vis-loop__server-lines" d={`M35 ${y} H58`} />
          <circle cx="66" cy={y} r="2.5" className="vis-loop__live" />
          <g transform={`translate(92 ${y})`}>
            <g className="vis-loop__ok" style={cssVars({ '--d': `${t + 120 + k * 80}ms` })}>
              <circle r="9" className="vis-loop__ok-bg" />
              <path className="vis-loop__ok-tick" d="M-4.5 0 L-1.5 3.5 L4.5 -3.5" />
            </g>
          </g>
        </g>
      ))}
    </g>
  );
}

/** 4. Measurement comes back and becomes an insight. */
function IconInsight({ t }: { t: number }) {
  const bars = [18, 32, 24, 46] as const;
  return (
    <g>
      <path className="vis-loop__axis" d="M-104 14 H-34" />
      {bars.map((h, k) => (
        <rect
          key={k}
          x={-100 + k * 17}
          y={12 - h}
          width="12"
          height={h}
          rx="1.5"
          className={`vis-loop__bar${k === 3 ? ' vis-loop__bar--hi' : ''}`}
          style={cssVars({ '--d': `${t - 160 + k * 60}ms` })}
        />
      ))}
      <path className="vis-loop__arrow" d="M-26 -18 H-4 M-11 -25 L-4 -18 L-11 -11" />
      <g transform="translate(54 -24)">
        <g className="vis-loop__insight" style={cssVars({ '--d': `${t + 180}ms` })}>
          <rect x="-48" y="-40" width="96" height="78" rx="6" className="vis-loop__insight-card" />
          <circle cx="-22" cy="-12" r="13" className="vis-loop__bulb" />
          <rect x="-28" y="3" width="12" height="8" rx="2" className="vis-loop__bulb-base" />
          <path className="vis-loop__rays" d="M-22 -32 V-36 M-40 -12 H-44 M-4 -12 H0 M-35 -25 L-38 -28 M-9 -25 L-6 -28" />
          <rect x="0" y="-22" width="38" height="6" rx="2" className="vis-loop__line" />
          <rect x="0" y="-9" width="28" height="6" rx="2" className="vis-loop__line vis-loop__line--dim" />
          <rect x="-36" y="20" width="72" height="6" rx="2" className="vis-loop__line vis-loop__line--gold" />
        </g>
      </g>
    </g>
  );
}

/** A circular "loop" glyph for the hub: two arcs chasing each other. */
function LoopGlyph({ r }: { r: number }) {
  const arcs: ReactNode[] = [];
  for (const [a0, a1] of [
    [-150, -20],
    [30, 160],
  ] as const) {
    const [x0, y0] = polar(0, 0, r, a0);
    const [x1, y1] = polar(0, 0, r, a1);
    const [tx, ty] = polar(0, 0, r, a1 + 14);
    const [bx, by] = polar(0, 0, r - 9, a1 - 6);
    const [cx, cy] = polar(0, 0, r + 9, a1 - 6);
    arcs.push(
      <g key={a0}>
        <path className="vis-loop__glyph" d={`M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`} />
        <path className="vis-loop__glyph-head" d={`M${bx} ${by} L${tx} ${ty} L${cx} ${cy} Z`} />
      </g>,
    );
  }
  return <>{arcs}</>;
}

/** Chapter 3, the centrepiece: the whole loop, owned end to end. A pulse runs it once, slowly, then data keeps flowing. */
export function PlatformLoop({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { stages } = visualText.platformLoop;
  const icons = [IconIntake, IconDashboard, IconPublish, IconInsight] as const;
  return (
    <svg
      key={run}
      className={`vis vis-loop${on ? ' is-on' : ''}`}
      viewBox="0 0 800 450"
      role="img"
      aria-label={`${stages.join(' → ')} ↻`}
    >
      <defs>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`${id}-bloom`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0 H0 V20" fill="none" stroke="#7fe9ff" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
      </defs>

      {/* the HUD screen */}
      <rect x="4" y="4" width="792" height="442" rx="10" className="vis-loop__screen" />
      <rect x="4" y="4" width="792" height="442" rx="10" fill={`url(#${id}-grid)`} />
      <path className="vis-corner" d="M0 26 V0 H26 M800 424 V450 H774" />

      {/* the track, then the lit trail the pulse leaves behind */}
      <path d={TRACK} className="vis-loop__track" />
      <path d={TRACK} pathLength={1000} className="vis-loop__trail" filter={`url(#${id}-glow)`} />
      {/* the pulse runs under the panels; each panel lights as it arrives */}
      <path d={TRACK} pathLength={1000} className="vis-loop__pulse" filter={`url(#${id}-bloom)`} />
      {/* after the first lap, data keeps flowing round the loop for as long as it is on screen */}
      <path d={TRACK} pathLength={1296} className="vis-loop__flow" filter={`url(#${id}-glow)`} />
      <path className="vis-loop__chev" d="M392 105 L404 115 L392 125 M408 325 L396 335 L408 345 M630 219 L640 231 L650 219 M150 231 L160 219 L170 231" />

      {/* the hub */}
      <g transform="translate(400 225)">
        <circle r="62" className="vis-loop__hub-ring" />
        <circle r="50" className="vis-sys" filter={`url(#${id}-glow)`} />
        <g className="vis-loop__hub">
          <LoopGlyph r={30} />
        </g>
        <path className="vis-loop__hub-gem" d="M0 -9 L9 0 L0 9 L-9 0 Z" filter={`url(#${id}-glow)`} />
      </g>

      {/* the four stations */}
      {STATIONS.map((s, i) => {
        const Icon = icons[i] ?? IconIntake;
        const t = at(i);
        const lines = splitTwoLines(stages[i] ?? '');
        return (
          <g key={i} transform={`translate(${s.x} ${s.y})`}>
            <g className="vis-loop__station" style={cssVars({ '--d': `${t - 120}ms` })}>
              <rect
                x={-PANEL_W / 2}
                y={-PANEL_H / 2}
                width={PANEL_W}
                height={PANEL_H}
                rx="8"
                className="vis-sys"
                filter={`url(#${id}-glow)`}
              />
              <path
                className="vis-loop__pips"
                d={Array.from({ length: i + 1 }, (_, k) => {
                  const px = -PANEL_W / 2 + 14 + k * 12;
                  const py = -PANEL_H / 2 + 14;
                  return `M${px} ${py - 4} L${px + 4} ${py} L${px} ${py + 4} L${px - 4} ${py} Z`;
                }).join(' ')}
              />
              <g transform="translate(0 2)">
                <Icon t={t} />
              </g>
              {lines.map((l, k) => (
                <text key={k} x="0" y={44 + k * 23} textAnchor="middle" className="vis-loop__label">
                  {l}
                </text>
              ))}
            </g>
            <rect
              x={-PANEL_W / 2}
              y={-PANEL_H / 2}
              width={PANEL_W}
              height={PANEL_H}
              rx="8"
              className="vis-loop__flash"
              filter={`url(#${id}-glow)`}
              style={cssVars({ '--d': `${t - 60}ms` })}
            />
            {i === 0 && (
              <rect
                x={-PANEL_W / 2}
                y={-PANEL_H / 2}
                width={PANEL_W}
                height={PANEL_H}
                rx="8"
                className="vis-loop__flash"
                filter={`url(#${id}-glow)`}
                style={cssVars({ '--d': `${PULSE_START + LOOP_MS - 60}ms` })}
              />
            )}
          </g>
        );
      })}

    </svg>
  );
}
