import { visualText } from '../../content';
import { SHOE_DETAIL, SHOE_SOLE, SHOE_UPPER } from './shapes';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './SchemaMap.css';

/** Row centres, shared by both cards so every value travels along a straight wire. */
const ROW_Y = [214, 334, 440] as const;
/** The first pair is the headline: bigger pill, bigger node, bigger words. */
const BIG = [true, false, false] as const;
const L_X = 20;
const L_W = 284;
const R_X = 640;
const R_W = 290;
const PILL_X = 42;
const SLOT_X = 660;
const SLOT_W = 228;
const NODE_X = 472;
/**
 * Swatches: our value (left) and their term (right). The headline pair is one colour that two
 * systems name differently: a clear blue on our side, a teal close to it on theirs.
 */
const OUR = ['#2f7fe0', '#ff9a6b', '#ffcf4a'] as const;
const THEIR = ['#1ba7a4', '#f2734f', '#ffb547'] as const;
/** Where each side draws the blue/teal line on the strip under the headline node (0..1). */
const OUR_EDGE = 0.62;
const THEIR_EDGE = 0.38;
const STRIP_W = 132;

function pillW(text: string, big: boolean): number {
  return Math.round(text.length * (big ? 26 : 21) * 0.6 + (big ? 74 : 62));
}

/** Our value as a System chip: swatch + mono word. Drawn with its left edge at x=0, centred on y=0. */
function OurPill({ text, i }: { text: string; i: number }) {
  const big = BIG[i] ?? false;
  const h = big ? 56 : 44;
  const w = pillW(text, big);
  const sw = big ? 14 : 11;
  return (
    <g>
      <rect x="0" y={-h / 2} width={w} height={h} rx={h / 2} className="vis-smap__pill" />
      <circle cx={h / 2} cy="0" r={sw} fill={OUR[i]} className="vis-smap__swatch" />
      <text x={h / 2 + sw + 12} y={big ? 9 : 7} className={`vis-smap__val${big ? ' vis-smap__val--big' : ''}`}>
        {text}
      </text>
    </g>
  );
}

/** Their term, written into their form in ink. Drawn with its left edge at x=0, centred on y=0. */
function TheirValue({ text, i }: { text: string; i: number }) {
  const big = BIG[i] ?? false;
  const h = big ? 60 : 46;
  const sw = big ? 15 : 11;
  return (
    <g>
      <rect x="0" y={-h / 2} width={SLOT_W} height={h} rx="4" className="vis-smap__filled vis-ink-stroke" />
      <circle cx={sw + 12} cy="0" r={sw} fill={THEIR[i]} className="vis-ink-stroke vis-ink-stroke--thin" />
      <text x={sw * 2 + 24} y={big ? 11 : 8} className={`vis-smap__term${big ? ' vis-smap__term--big' : ''}`}>
        {text}
      </text>
    </g>
  );
}

function Sparkle({ r }: { r: number }) {
  const k = r * 0.28;
  return <path className="vis-smap__spark" d={`M0 ${-r} L${k} ${-k} L${r} 0 L${k} ${k} L0 ${r} L${-k} ${k} L${-r} 0 L${-k} ${-k} Z`} />;
}

/** Cluster, the insight: our values, translated into the retailer's own words and written into their catalog. */
export function SchemaMap({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { from, to, fields } = visualText.schemaMap;
  const { caption, pairs } = visualText.schemaValues;
  const [capA, capB] = caption.includes('. ') ? [caption.slice(0, caption.indexOf('. ') + 1), caption.slice(caption.indexOf('. ') + 2)] : [caption, ''];
  return (
    <svg
      key={run}
      className={`vis vis-smap${on ? ' is-on' : ''}`}
      viewBox="0 0 950 520"
      role="img"
      aria-label={`${from} → ${to}: ${pairs.map(([a, b]) => `${a} → ${b}`).join(', ')}. ${caption}`}
    >
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" className="vis-dot" />
        </pattern>
        <linearGradient id={`${id}-hue`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2563d8" />
          <stop offset="0.5" stopColor={OUR[0]} />
          <stop offset="0.75" stopColor="#1f9bc2" />
          <stop offset="1" stopColor={THEIR[0]} />
        </linearGradient>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* LEFT: our catalog (System) */}
      <g className="vis-smap__left">
        <rect x={L_X} y="24" width={L_W} height="476" rx="10" className="vis-sys" filter={`url(#${id}-glow)`} />
        <path className="vis-corner" d={`M${L_X - 6} 44 V18 H${L_X + 20} M${L_X + L_W + 6} 480 V506 H${L_X + L_W - 20}`} />
        <path className="vis-smap__diamond" d="M46 52 L54 60 L46 68 L38 60 Z" />
        <text x="64" y="68" className="vis-smap__title">
          {from}
        </text>
        <path className="vis-smap__rule" d={`M38 90 H${L_X + L_W - 18}`} />
        {pairs.map(([ours = ''], i) => {
          const y = ROW_Y[i] ?? 0;
          const big = BIG[i] ?? false;
          const field = fields[i]?.[0] ?? '';
          return (
            <g key={ours}>
              <text x={PILL_X + 2} y={y - (big ? 42 : 34)} className="vis-smap__field">
                {field}
              </text>
              <g transform={`translate(${PILL_X} ${y})`}>
                <OurPill text={ours} i={i} />
              </g>
            </g>
          );
        })}
      </g>

      {/* RIGHT: the retailer's own product form (ink) */}
      <g className="vis-smap__right">
        <path className="vis-ink-shadow" d={`M${R_X + 8} 28 L${R_X + R_W + 8} 22 L${R_X + R_W + 10} 512 L${R_X + 12} 508 Z`} />
        <path className="vis-paper vis-ink-stroke vis-ink-stroke--heavy" d={`M${R_X} 20 L${R_X + R_W} 14 L${R_X + R_W + 2} 502 L${R_X + 4} 498 Z`} />
        <path className="vis-smap__header vis-ink-stroke" d={`M${R_X} 20 L${R_X + R_W} 14 L${R_X + R_W} 66 L${R_X} 70 Z`} />
        <path d={`M${R_X} 20 L${R_X + R_W} 14 L${R_X + R_W} 66 L${R_X} 70 Z`} fill={`url(#${id}-dots)`} opacity="0.25" />
        <text x={R_X + 18} y="56" className="vis-smap__rtitle">
          {to}
        </text>
        <rect x={R_X + 18} y="82" width="104" height="64" className="vis-smap__photo vis-ink-stroke vis-ink-stroke--thin" />
        <g transform={`translate(${R_X + 70} 116) scale(0.62) translate(-70 -46)`}>
          <path d={SHOE_UPPER} className="vis-smap__shoe vis-ink-stroke" style={{ fill: THEIR[0] }} />
          <path d={SHOE_SOLE} className="vis-paper vis-ink-stroke" />
          <path d={SHOE_DETAIL} className="vis-ink-line" />
        </g>
        <path className="vis-smap__scrib" d={`M${R_X + 138} 100 h120 M${R_X + 138} 126 h80`} />
        {pairs.map(([ours = ''], i) => {
          const y = ROW_Y[i] ?? 0;
          const big = BIG[i] ?? false;
          const h = big ? 60 : 46;
          const label = fields[i]?.[1] ?? '';
          return (
            <g key={ours}>
              <text x={SLOT_X} y={y - h / 2 - 10} className={`vis-smap__label${big ? ' vis-smap__label--big' : ''}`}>
                {label}
              </text>
              <rect x={SLOT_X} y={y - h / 2} width={SLOT_W} height={h} rx="4" className="vis-smap__empty" />
            </g>
          );
        })}
      </g>

      {/* the caption: the whole insight in one line */}
      <g transform="translate(472 66) rotate(-2)">
        <g className="vis-smap__cap">
          <rect x="-150" y="-46" width="300" height="92" className="vis-ink-shadow" transform="translate(5 5)" />
          <rect x="-150" y="-46" width="300" height="92" className="vis-caption" />
          <text y={capB ? -6 : 10} textAnchor="middle" className="vis-smap__cap-txt">
            {capA}
          </text>
          {capB && (
            <text y="30" textAnchor="middle" className="vis-smap__cap-txt">
              {capB}
            </text>
          )}
        </g>
      </g>

      {/* wires, each passing through a translate node */}
      {pairs.map(([ours = ''], i) => {
        const y = ROW_Y[i] ?? 0;
        const big = BIG[i] ?? false;
        const t = 650 + i * 380;
        const x0 = L_X + L_W;
        return (
          <g key={ours}>
            {big ? (
              <>
                {/* the headline wire carries our blue in and their teal out */}
                <path d={`M${x0} ${y} H${NODE_X}`} pathLength={1} className="vis-smap__wire vis-smap__wire--big" style={cssVars({ '--d': '300ms', stroke: OUR[0] })} />
                <path d={`M${NODE_X} ${y} H${SLOT_X}`} pathLength={1} className="vis-smap__wire vis-smap__wire--big" style={cssVars({ '--d': `${t + 380}ms`, stroke: THEIR[0] })} />
                {/* the same colour range, cut in two different places */}
                <g transform={`translate(${NODE_X - STRIP_W / 2} ${y + 50})`}>
                  <g className="vis-smap__strip" style={cssVars({ '--d': `${t + 700}ms` })}>
                    <rect width={STRIP_W} height="14" rx="3" fill={`url(#${id}-hue)`} className="vis-smap__strip-bar" />
                    <path className="vis-smap__edge-our" d={`M${STRIP_W * OUR_EDGE} -8 V22 M${STRIP_W * OUR_EDGE - 6} -14 L${STRIP_W * OUR_EDGE} -6 L${STRIP_W * OUR_EDGE + 6} -14 Z`} />
                    <path className="vis-smap__edge-their" d={`M${STRIP_W * THEIR_EDGE} -8 V22 M${STRIP_W * THEIR_EDGE - 6} 28 L${STRIP_W * THEIR_EDGE} 20 L${STRIP_W * THEIR_EDGE + 6} 28 Z`} />
                  </g>
                </g>
              </>
            ) : (
              <>
                <path d={`M${x0} ${y} H${SLOT_X}`} pathLength={1} className="vis-smap__wire" style={cssVars({ '--d': `${300 + i * 120}ms` })} />
                <path d={`M${NODE_X} ${y} H${SLOT_X}`} pathLength={1} className="vis-smap__wire-ink" style={cssVars({ '--d': `${t + 380}ms` })} />
              </>
            )}
            <circle cx={x0} cy={y} r="6" className="vis-smap__port" />
            <g transform={`translate(${NODE_X} ${y})`}>
              <g className="vis-smap__node" style={cssVars({ '--d': `${t + 300}ms` })}>
                <circle r={big ? 34 : 25} className="vis-sys" filter={`url(#${id}-glow)`} />
                <Sparkle r={big ? 20 : 14} />
                <g transform={`translate(${big ? 16 : 12} ${big ? -14 : -10})`}>
                  <Sparkle r={big ? 7 : 5} />
                </g>
              </g>
            </g>
          </g>
        );
      })}

      {/* our value travels to the node... */}
      {pairs.map(([ours = ''], i) => {
        const y = ROW_Y[i] ?? 0;
        const big = BIG[i] ?? false;
        const w = pillW(ours, big);
        const t = 650 + i * 380;
        return (
          <g key={ours} transform={`translate(${NODE_X - w / 2} ${y})`}>
            <g className="vis-smap__go" style={cssVars({ '--dx': `${PILL_X - (NODE_X - w / 2)}px`, '--d': `${t}ms` })}>
              <OurPill text={ours} i={i} />
            </g>
          </g>
        );
      })}

      {/* ...and arrives as their word, filling the empty slot */}
      {pairs.map(([ours = '', theirs = ''], i) => {
        const y = ROW_Y[i] ?? 0;
        const big = BIG[i] ?? false;
        const t = 650 + i * 380;
        return (
          <g key={ours}>
            <g transform={`translate(${SLOT_X} ${y})`}>
              <g className="vis-smap__land" style={cssVars({ '--dx': `${NODE_X - SLOT_X - SLOT_W / 2}px`, '--d': `${t + 380}ms` })}>
                <TheirValue text={theirs} i={i} />
              </g>
            </g>
            <g transform={`translate(${SLOT_X + SLOT_W + 22} ${y})`}>
              <g className="vis-smap__check" style={cssVars({ '--d': `${t + 760}ms` })}>
                <circle r={big ? 17 : 14} className="vis-smap__check-bg vis-ink-stroke" />
                <path className="vis-smap__tick" d={big ? 'M-8 0 L-2 6 L8 -6' : 'M-6 0 L-2 4 L6 -5'} />
              </g>
            </g>
          </g>
        );
      })}

      {/* their product card, complete */}
      <g transform={`translate(${R_X + R_W - 18} 92)`}>
        <g className="vis-smap__done">
          <path className="vis-smap__burst vis-ink-stroke" d="M0 -40 L10 -18 L34 -26 L22 -6 L42 6 L18 12 L24 36 L4 22 L-10 40 L-12 16 L-36 20 L-20 2 L-38 -14 L-14 -14 L-18 -38 Z" />
          <path className="vis-smap__tick vis-smap__tick--ink" d="M-10 0 L-3 7 L11 -8" />
        </g>
      </g>
    </svg>
  );
}
