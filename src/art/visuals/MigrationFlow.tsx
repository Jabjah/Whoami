import { visualText } from '../../content';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';

const TILE_COLORS = ['#7fe9ff', '#ffcf4a', '#ff7a59', '#9dffb4', '#c9a3ff', '#ffffff'] as const;
const ENDPOINTS = [58, 136, 214, 292] as const;

/** Splits a label onto at most two lines at the middle-most space. */
function twoLines(s: string): string[] {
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

/** Chapter 3, beat 1: campaigns stream off the incumbent across a bridge, then publish everywhere at once. */
export function MigrationFlow({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { from, to } = visualText.migrationFlow;
  const fromLines = twoLines(from);
  // two staggered rows of campaign tiles parked on the bridge deck
  const tiles = Array.from({ length: 18 }, (_, i) => {
    const row = i % 2;
    const col = Math.floor(i / 2);
    return { x: 176 + col * 17 + row * 8, y: row ? 184 : 170, c: TILE_COLORS[(i * 5) % TILE_COLORS.length] ?? '#ffffff', i };
  });
  return (
    <svg
      key={run}
      className={`vis vis-mig${on ? ' is-on' : ''}`}
      viewBox="0 0 640 360"
      role="img"
      aria-label={`${from} → ${to}`}
    >
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" className="vis-dot" />
        </pattern>
        <pattern id={`${id}-water`} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="2" fill="#ffffff" fillOpacity="0.35" />
        </pattern>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9a3" stopOpacity="0" />
          <stop offset="1" stopColor="#ffd84a" stopOpacity="0.55" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ground and the gap */}
      <rect x="0" y="40" width="640" height="232" fill={`url(#${id}-sky)`} />
      <path className="vis-mig__water" d="M150 272 C 190 262, 290 262, 340 272 L340 330 L150 330 Z" />
      <path d="M150 272 C 190 262, 290 262, 340 272 L340 330 L150 330 Z" fill={`url(#${id}-water)`} />
      <path className="vis-mig__ground" d="M0 272 H152 L150 330 H0 Z M338 272 H640 V330 H340 Z" />
      <path className="vis-ink-line vis-ink-line--heavy" d="M0 272 H152 M338 272 H640" />

      {/* INCUMBENT: grey, heavy, inked block */}
      <g className="vis-mig__old">
        <path className="vis-mig__old-side" d="M138 112 L156 98 V256 L138 272 Z" />
        <path className="vis-mig__old-top" d="M24 112 L42 98 H156 L138 112 Z" />
        <rect x="24" y="112" width="114" height="160" className="vis-mig__old-face" />
        <rect x="24" y="112" width="114" height="160" fill={`url(#${id}-dots)`} opacity="0.45" />
        <path className="vis-mig__old-slots" d="M40 136 H122 M40 152 H104 M40 168 H116" />
        <rect x="24" y="112" width="114" height="160" className="vis-ink-stroke vis-ink-stroke--heavy vis-nofill" />
        <g transform="translate(81 300) rotate(-2)">
          <rect x="-66" y="-16" width="132" height={fromLines.length * 20 + 12} className="vis-mig__oldcap" />
          {fromLines.map((l, i) => (
            <text key={i} x="0" y={i * 20} dy="4" textAnchor="middle" className="vis-mig__oldcap-txt">
              {l}
            </text>
          ))}
        </g>
      </g>

      {/* the bridge */}
      <g className="vis-mig__bridge">
        <path className="vis-mig__arch" d="M156 260 C 196 214, 296 214, 336 260" />
        <path className="vis-ink-line" d="M190 230 V198 M218 218 V198 M246 214 V198 M274 216 V198 M302 226 V198" />
        <rect x="150" y="196" width="192" height="12" className="vis-mig__deck" />
      </g>

      {/* the stream of campaign tiles */}
      {tiles.map((t) => (
        <g key={t.i} transform={`translate(${t.x} ${t.y})`}>
          <g className="vis-mig__tile" style={cssVars({ '--dx': `${80 - t.x}px`, '--d': `${(17 - t.i) * 45}ms` })}>
            <rect x="-7" y="-6" width="14" height="12" rx="2" fill={t.c} className="vis-ink-stroke vis-ink-stroke--thin" />
            <path className="vis-ink-line vis-ink-line--thin" d="M-4 -1 H4 M-4 2 H1" />
          </g>
        </g>
      ))}

      {/* NEW PLATFORM: bright System block */}
      <g className="vis-mig__new">
        <rect x="340" y="100" width="128" height="172" rx="6" className="vis-sys" filter={`url(#${id}-glow)`} />
        <path className="vis-mig__goldkey" d="M352 112 H456" />
        <path className="vis-corner" d="M334 116 V94 H356 M474 256 V278 H452" />
        <g className="vis-mig__intake">
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={358 + c * 24}
                y={180 + r * 22}
                width="16"
                height="13"
                rx="2"
                fill={TILE_COLORS[(r * 4 + c) % TILE_COLORS.length]}
                className="vis-mig__intake-tile"
              />
            )),
          )}
        </g>
        <text x="404" y="152" textAnchor="middle" className="vis-mig__newlabel">
          {to}
        </text>
      </g>

      {/* fan out to every ad server at once */}
      {ENDPOINTS.map((y, i) => (
        <g key={y}>
          <path
            className="vis-mig__fan"
            d={`M468 186 C 516 186, 520 ${y}, 560 ${y}`}
            filter={`url(#${id}-glow)`}
          />
          <g transform={`translate(${588} ${y})`}>
            <g className="vis-mig__end" style={cssVars({ '--d': `${1350 + i * 30}ms` })}>
              <rect x="-28" y="-24" width="56" height="48" rx="5" className="vis-sys" />
              <path className="vis-mig__end-bars" d="M-16 -10 H16 M-16 0 H16 M-16 10 H16" />
              <circle cx="20" cy="-10" r="3" className="vis-mig__led" />
              <circle cx="20" cy="0" r="3" className="vis-mig__led" />
              <circle cx="20" cy="10" r="3" className="vis-mig__led" />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
