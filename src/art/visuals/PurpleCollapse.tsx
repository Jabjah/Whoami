import { visualText } from '../../content';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';

const CX = 320;
const CY = 172;

/** Hand-placed chaos: centre x/y, tilt, lettering style, ink colour, paper colour. */
const TAGS: ReadonlyArray<readonly [number, number, number, number, number, number, number]> = [
  [86, 52, -14, 0, 0, 0, 1.15],
  [226, 92, 9, 1, 1, 1, 0.9],
  [372, 40, -4, 2, 2, 0, 1],
  [500, 86, 17, 3, 3, 2, 1.2],
  [566, 172, -19, 0, 4, 0, 0.85],
  [64, 150, 22, 1, 5, 1, 1.1],
  [180, 178, -12, 2, 6, 0, 0.95],
  [300, 136, 6, 3, 0, 2, 1.25],
  [440, 166, -9, 0, 1, 0, 0.9],
  [522, 254, 11, 1, 2, 1, 1],
  [110, 256, -6, 3, 3, 0, 1.05],
  [262, 232, 14, 0, 4, 2, 0.95],
  [404, 280, -15, 2, 5, 0, 0.9],
  [566, 326, 8, 3, 6, 1, 0.9],
  [66, 322, -10, 0, 0, 0, 1.2],
  [196, 318, 12, 1, 1, 2, 1],
  [330, 330, -7, 2, 2, 1, 1.1],
  [356, 198, 20, 3, 3, 0, 1],
];
const FONT_CLASS = ['vis-hand', 'vis-cond', 'vis-mono', 'vis-serif'] as const;
const INKS = ['#7b3fc4', '#a05ac9', '#5b2a86', '#c084fc', '#6a1b9a', '#8e44ad', '#b07cd8'] as const;
const PAPERS = ['#ffffff', '#fff4d8', '#fdeefe'] as const;

/** Chapter 2 signature: eighteen messy spellings of purple collapse into one clean colour family. */
export function PurpleCollapse({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { spellings, family } = visualText.purpleCollapse;
  return (
    <svg
      key={run}
      className={`vis vis-purple${on ? ' is-on' : ''}`}
      viewBox="0 0 640 360"
      role="img"
      aria-label={`${spellings.length} × → ${family}`}
    >
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" className="vis-dot" />
        </pattern>
        <linearGradient id={`${id}-sw`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9a3ff" />
          <stop offset="0.5" stopColor="#8b4fe0" />
          <stop offset="1" stopColor="#5b2a9e" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* spokes left behind: every spelling now points at one family */}
      <g className="vis-purple__spokes">
        {TAGS.map(([x, y], i) => (
          <g key={i}>
            <path className="vis-purple__spoke" d={`M${x} ${y} L${CX} ${CY}`} style={cssVars({ '--d': `${900 + i * 18}ms` })} />
            <path className="vis-purple__node" d={`M${x} ${y - 5} L${x + 5} ${y} L${x} ${y + 5} L${x - 5} ${y} Z`} style={cssVars({ '--d': `${900 + i * 18}ms` })} />
          </g>
        ))}
      </g>

      {/* the chaos: ink-lettered tags that tumble into the centre */}
      {spellings.map((word, i) => {
        const t = TAGS[i % TAGS.length] ?? TAGS[0]!;
        const [x, y, rot, font, ink, paper, size] = t;
        const w = Math.max(48, word.length * 10.5 + 26);
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <g
              className="vis-purple__tag"
              style={cssVars({
                '--dx': `${CX - x}px`,
                '--dy': `${CY - y}px`,
                '--r': `${rot}deg`,
                '--spin': `${rot > 0 ? 300 : -300}deg`,
                '--d': `${380 + ((i * 7) % 18) * 22}ms`,
              })}
            >
              <g transform={`scale(${size})`}>
                <rect x={-w / 2 + 3} y={-14} width={w} height={32} rx="5" className="vis-ink-shadow" />
                <rect x={-w / 2} y={-17} width={w} height={32} rx="5" fill={PAPERS[paper]} className="vis-ink-stroke" />
                <circle cx={-w / 2 + 9} cy="-1" r="3.2" className="vis-purple__hole" />
                <text x="6" y="5" textAnchor="middle" fill={INKS[ink]} className={`vis-purple__word ${FONT_CLASS[font]}`}>
                  {word}
                </text>
              </g>
            </g>
          </g>
        );
      })}

      {/* the order: one System chip */}
      <g transform={`translate(${CX} ${CY})`}>
        <g className="vis-purple__chip">
          <rect x="-150" y="-60" width="300" height="120" rx="10" className="vis-sys" filter={`url(#${id}-glow)`} />
          <path className="vis-corner" d="M-156 -44 V-66 H-134 M156 44 V66 H134" />
          <rect x="-126" y="-40" width="64" height="64" rx="8" fill={`url(#${id}-sw)`} className="vis-purple__swatch" />
          <rect x="-126" y="-40" width="64" height="64" rx="8" fill={`url(#${id}-dots)`} opacity="0.25" />
          <text x="-44" y="4" className="vis-purple__family">
            {family}
          </text>
          <g className="vis-purple__pips">
            {spellings.map((_, i) => (
              <rect key={i} x={-40 + i * 10} y="20" width="6" height="6" transform={`rotate(45 ${-37 + i * 10} 23)`} />
            ))}
          </g>
        </g>
      </g>
    </svg>
  );
}
