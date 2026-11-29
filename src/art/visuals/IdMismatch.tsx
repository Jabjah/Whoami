import { visualText } from '../../content';
import { SHOE_DETAIL, SHOE_SOLE, SHOE_UPPER } from './shapes';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './IdMismatch.css';

type RowKind = 'match' | 'broken' | 'missing';

/** Row centres for the four IDs, the two sticker columns and the link zone between them. */
const ROW_Y = [236, 314, 392, 470] as const;
const KIND: readonly RowKind[] = ['match', 'broken', 'missing', 'broken'];
/** Seeds for the drawn codes (never shown as text): identical for the match, different otherwise. */
const SEEDS: readonly [string, string | null][] = [
  ['036000291452', '036000291452'],
  ['00012345678905', '40061598277134'],
  ['5012345678900', null],
  ['ZX4471RUN', 'R2-ZX-B19'],
];
const L_STICK = 270;
const R_STICK = 584;
const STICK_W = 96;
const STICK_H = 48;
const MID = 477;

/** Deterministic barcode bars from a seed string, laid across `w`. */
function bars(seed: string, w: number): { x: number; w: number }[] {
  const raw: { x: number; w: number }[] = [];
  let x = 0;
  for (let k = 0; k < 2; k += 1) {
    for (let i = 0; i < seed.length; i += 1) {
      const c = seed.charCodeAt(i) + k * 7 + i;
      const bw = (c % 4) + 1;
      const gap = ((c * 5) % 3) + 1.5;
      raw.push({ x, w: bw });
      x += bw + gap;
    }
  }
  const s = w / x;
  return raw.map((b) => ({ x: b.x * s, w: Math.max(1.2, b.w * s) }));
}

function Sticker({ seed, sys }: { seed: string; sys: boolean }) {
  return (
    <g>
      <rect x="0" y="0" width={STICK_W} height={STICK_H} rx="4" className={sys ? 'vis-idm__stick-sys' : 'vis-idm__stick-ink'} />
      {bars(seed, STICK_W - 16).map((b, i) => (
        <rect key={i} x={8 + b.x} y="7" width={b.w} height={STICK_H - 14} className={sys ? 'vis-idm__bar-sys' : 'vis-idm__bar-ink'} />
      ))}
    </g>
  );
}

function Shoe() {
  return (
    <>
      <path d={SHOE_UPPER} className="vis-idm__shoe vis-ink-stroke" />
      <path d={SHOE_SOLE} className="vis-paper vis-ink-stroke" />
      <path d={SHOE_DETAIL} className="vis-ink-line" />
    </>
  );
}

/** Chain link, drawn centred on the origin. */
function Link({ x, rot }: { x: number; rot: number }) {
  return <rect x={x - 17} y="-9" width="34" height="18" rx="9" transform={`rotate(${rot} ${x} 0)`} className="vis-idm__link" />;
}

/** Cluster, the problem: the same sneaker in two systems, and the IDs cannot prove it. */
export function IdMismatch({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { left, right, ids } = visualText.idMismatch;
  return (
    <svg
      key={run}
      className={`vis vis-idm${on ? ' is-on' : ''}`}
      viewBox="0 0 950 520"
      role="img"
      aria-label={`${left} ≠ ${right}: ${ids.join(', ')}`}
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

      {/* LEFT: the retailer's listing (ink) */}
      <g className="vis-idm__left">
        <path className="vis-ink-shadow" d="M30 30 L268 24 L272 514 L34 518 Z" />
        <path className="vis-paper vis-ink-stroke vis-ink-stroke--heavy" d="M20 20 L258 16 L262 506 L24 510 Z" />
        <path className="vis-idm__header vis-ink-stroke" d="M20 20 L258 16 L258 64 L20 68 Z" />
        <path d="M20 20 L258 16 L258 64 L20 68 Z" fill={`url(#${id}-dots)`} opacity="0.25" />
        <text x="139" y="53" textAnchor="middle" className="vis-idm__ltitle">
          {left}
        </text>
        <rect x="40" y="80" width="198" height="104" className="vis-idm__photo vis-ink-stroke" />
        <rect x="40" y="80" width="198" height="104" fill={`url(#${id}-dots)`} opacity="0.35" />
        <g transform="translate(56 86) rotate(-5 70 40) scale(1.18)">
          <Shoe />
        </g>
        <path className="vis-idm__scrib" d="M42 212 h150 M42 238 h104" />
        <path className="vis-idm__stars" d="M50 262 l5 10 11 1 -8 7 3 11 -11 -6 -10 6 3 -11 -8 -7 11 -1 Z M80 262 l5 10 11 1 -8 7 3 11 -11 -6 -10 6 3 -11 -8 -7 11 -1 Z M110 262 l5 10 11 1 -8 7 3 11 -11 -6 -10 6 3 -11 -8 -7 11 -1 Z M140 262 l5 10 11 1 -8 7 3 11 -11 -6 -10 6 3 -11 -8 -7 11 -1 Z" />
        <rect x="42" y="318" width="84" height="26" rx="3" className="vis-ink-fill" />
        <rect x="42" y="440" width="150" height="40" rx="20" className="vis-idm__btn vis-ink-stroke" />
      </g>

      {/* RIGHT: the catalog's entry (System) */}
      <g className="vis-idm__right">
        <rect x="692" y="18" width="238" height="490" rx="10" className="vis-sys" filter={`url(#${id}-glow)`} />
        <path className="vis-corner" d="M686 38 V12 H712 M936 488 V514 H910" />
        <path className="vis-idm__diamond" d="M716 41 L724 49 L716 57 L708 49 Z" />
        <text x="734" y="57" className="vis-idm__rtitle">
          {right}
        </text>
        <rect x="712" y="80" width="198" height="104" rx="6" className="vis-idm__plate" />
        <g transform="translate(728 88) scale(1.18)">
          <Shoe />
        </g>
        {[214, 252, 290, 328, 366, 404, 442, 480].map((y, i) => (
          <g key={y}>
            <path className="vis-idm__diamond vis-idm__diamond--dim" d={`M716 ${y - 5} L721 ${y} L716 ${y + 5} L711 ${y} Z`} />
            <rect x="730" y={y - 4} width={[140, 104, 156, 90, 122, 70, 130, 96][i] ?? 100} height="8" rx="3" className="vis-idm__row" />
          </g>
        ))}
      </g>

      {/* "obviously the same shoe": an equals badge between the two photos */}
      <g transform={`translate(${MID} 132)`}>
        <g className="vis-idm__same">
          <path className="vis-idm__same-line" d="M-200 0 H-48 M48 0 H200" />
          <circle r="40" className="vis-caption" />
          <path className="vis-idm__eq" d="M-18 -9 H18 M-18 9 H18" />
        </g>
      </g>

      {/* the four IDs try to connect */}
      {ids.map((name, i) => {
        const y = ROW_Y[i] ?? 0;
        const kind = KIND[i] ?? 'broken';
        const [ls, rs] = SEEDS[i] ?? ['0', null];
        const t = 600 + i * 330;
        const tagW = name.length * 13 + 26;
        return (
          <g key={name} className={`vis-idm__rowg vis-idm__rowg--${kind}`}>
            {/* wires */}
            {kind === 'match' && (
              <path d={`M${L_STICK + STICK_W} ${y} H${R_STICK}`} pathLength={1} className="vis-idm__wire vis-idm__wire--ok" style={cssVars({ '--d': `${t + 250}ms` })} />
            )}
            {kind === 'broken' && (
              <>
                <path d={`M${L_STICK + STICK_W} ${y} H${MID - 30}`} pathLength={1} className="vis-idm__wire vis-idm__wire--bad" style={cssVars({ '--d': `${t + 250}ms` })} />
                <path d={`M${R_STICK} ${y} H${MID + 30}`} pathLength={1} className="vis-idm__wire vis-idm__wire--bad" style={cssVars({ '--d': `${t + 250}ms` })} />
              </>
            )}
            {kind === 'missing' && (
              <path d={`M${L_STICK + STICK_W} ${y} H${R_STICK - 30}`} pathLength={1} className="vis-idm__wire vis-idm__wire--none" style={cssVars({ '--d': `${t + 250}ms` })} />
            )}

            {/* left sticker, pinned to the listing */}
            <g transform={`translate(${L_STICK} ${y - STICK_H / 2})`}>
              <g className="vis-idm__stick vis-idm__stick--l" style={cssVars({ '--d': `${t}ms` })}>
                <Sticker seed={ls} sys={false} />
              </g>
            </g>

            {/* right sticker, or the empty slot where it should be */}
            <g transform={`translate(${R_STICK} ${y - STICK_H / 2})`}>
              <g className="vis-idm__stick vis-idm__stick--r" style={cssVars({ '--d': `${t + 80}ms` })}>
                {rs ? (
                  <Sticker seed={rs} sys />
                ) : (
                  <>
                    <rect x="0" y="0" width={STICK_W} height={STICK_H} rx="4" className="vis-idm__empty" />
                    <text x={STICK_W / 2} y="40" textAnchor="middle" className="vis-idm__q">
                      ?
                    </text>
                  </>
                )}
              </g>
            </g>

            {/* the ID name rides above the link zone */}
            <g transform={`translate(${MID} ${y - 30})`}>
              <rect x={-tagW / 2} y="-15" width={tagW} height="30" rx="4" className="vis-idm__tag" />
              <text y="8" textAnchor="middle" className="vis-idm__tagtxt">
                {name}
              </text>
            </g>

            {/* the verdict */}
            <g transform={`translate(${MID} ${y + 4})`}>
              <g className={`vis-idm__verdict vis-idm__verdict--${kind}`} style={cssVars({ '--d': `${t + 520}ms` })}>
                {kind === 'match' && (
                  <>
                    <Link x={-13} rot={0} />
                    <Link x={13} rot={0} />
                    <g transform="translate(40 0)">
                      <circle r="14" className="vis-idm__ok-bg" />
                      <path className="vis-idm__tick" d="M-7 0 L-2 5 L7 -5" />
                    </g>
                  </>
                )}
                {kind === 'broken' && (
                  <>
                    <Link x={-22} rot={-18} />
                    <Link x={22} rot={18} />
                    <path className="vis-idm__crack" d="M-3 -18 L4 -6 L-4 2 L3 16" />
                    <path className="vis-idm__spark" d="M-8 18 L-14 26 M8 18 L14 26 M0 20 V28" />
                  </>
                )}
                {kind === 'missing' && <path className="vis-idm__fray" d="M30 -10 L40 -4 M30 0 L42 0 M30 10 L40 4" />}
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
