import type { ReactElement, ReactNode } from 'react';
import { Icon } from '../art/Icon';
import type { Achievement } from '../content';

/*
 * The small picture in each trophy tile on "PM skills" beat 2: one SVG per achievement on a
 * 200×216 board (about the tile's art box), so it scales to the tile without clipping. Lettering comes from the
 * achievement's `figures` (content.ts). Kept deliberately simple so it reads small.
 */

const W = 200;
const H = 216;

/** A star burst: `n` points alternating between radius `r1` and `r2`. */
function burstPoints(cx: number, cy: number, r1: number, r2: number, n: number): string {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? r1 : r2;
    const a = (Math.PI * i) / n - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

const BURST = burstPoints(132, 146, 62, 47, 12);

/** A navy disc with an icon in it (the AI sparkle, an agent). */
function Badge({ cx, cy, r, icon }: { cx: number; cy: number; r: number; icon: 'ai' | 'agent' }) {
  const s = r * 1.3;
  return (
    <g className="tart__badge">
      <circle cx={cx + 3} cy={cy + 3} r={r} className="tart__shadow" />
      <circle cx={cx} cy={cy} r={r} className="tart__disc" />
      <g transform={`translate(${cx - s / 2} ${cy - s / 2})`}>
        <Icon name={icon} size={s} />
      </g>
    </g>
  );
}

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg className="tart" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {children}
    </svg>
  );
}

export function TrophyArt({ achievement }: { achievement: Achievement }): ReactElement {
  const [a = '', b = ''] = achievement.figures;
  switch (achievement.art) {
    case 'zero-to-product':
      // 0, top left → a burst with the result in it, bottom right
      return (
        <Svg>
          <text x="50" y="104" textAnchor="middle" className="tart__big tart__zero">
            {a}
          </text>
          <path className="tart__arrow" d="M72 76l32 32M88 110h18v-18" />
          <g className="tart__pop">
            <polygon points={BURST} className="tart__burst" />
            <text x="132" y="156" textAnchor="middle" className="tart__burst-text" transform="rotate(-6 132 146)">
              {b}
            </text>
          </g>
        </Svg>
      );
    case 'campaigns':
      // two stacked campaign cards, the scale under them
      return (
        <Svg>
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${46 + i * 24} ${14 + i * 26})`}>
              <rect width="84" height="64" rx="5" className="tart__tile" />
              <rect x="9" y="10" width="26" height="26" rx="3" className="tart__tile-img" />
              <path d="M43 16h30M43 28h20M9 50h66" className="tart__tile-line" />
            </g>
          ))}
          <text x="100" y="154" textAnchor="middle" className="tart__big tart__count">
            {a}
          </text>
          <g transform="rotate(-3 100 184)">
            <rect x="56" y="166" width="88" height="36" className="tart__money-box" />
            <text x="100" y="194" textAnchor="middle" className="tart__money">
              {b}
            </text>
          </g>
        </Svg>
      );
    case 'enrichment':
      // a catalog card → the AI sparkle
      return (
        <Svg>
          <g transform="translate(14 28)">
            <rect width="76" height="160" rx="6" className="tart__tile" />
            <rect x="9" y="10" width="58" height="48" rx="3" className="tart__tile-img" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i} className="tart__row">
                <rect x="9" y={72 + i * 21} width="11" height="11" rx="2" />
                <path d={`M27 ${77.5 + i * 21}h${38 - (i % 2) * 12}`} />
              </g>
            ))}
          </g>
          <path className="tart__arrow" d="M98 108h22M110 96l12 12-12 12" />
          <Badge cx={160} cy={108} r={34} icon="ai" />
        </Svg>
      );
    case 'agents':
      // two agents, each with what it makes: a chart, an image
      return (
        <Svg>
          <Badge cx={52} cy={54} r={32} icon="agent" />
          <g transform="translate(84 66)">
            <rect width="50" height="50" rx="5" className="tart__tile" />
            <rect x="9" y="28" width="8" height="14" className="tart__bar" />
            <rect x="21" y="19" width="8" height="23" className="tart__bar" />
            <rect x="33" y="10" width="8" height="32" className="tart__bar" />
          </g>
          <Badge cx={152} cy={156} r={32} icon="agent" />
          <g transform="translate(62 144)">
            <rect width="50" height="50" rx="5" className="tart__tile" />
            <path d="M7 42l11-13 8 8 7-7 10 12" className="tart__tile-line" />
            <circle cx="35" cy="14" r="5" className="tart__tile-img" />
          </g>
        </Svg>
      );
  }
}
