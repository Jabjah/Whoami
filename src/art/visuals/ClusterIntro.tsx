import { visualText } from '../../content';
import { SHOE_DETAIL, SHOE_SOLE, SHOE_UPPER, splitTwoLines } from './shapes';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './ClusterIntro.css';

/** LEFT: the raw product (System). */
const API = { x: 20, y: 222, w: 316, h: 276 } as const;
const TAG_X = [16, 190] as const;
const TAG_W = 164;
const TAG_Y = 96;
const TAG_H = 62;
/** Where each feed pours into the API block. */
const POUR_X = [120, 236] as const;
/** JSON-like rows inside the block: indent, key width, value width, value tone. */
const ROWS: ReadonlyArray<readonly [number, number, number, 'gold' | 'text']> = [
  [0, 54, 120, 'text'],
  [22, 70, 86, 'gold'],
  [22, 46, 132, 'text'],
  [44, 62, 70, 'gold'],
  [22, 58, 104, 'text'],
  [0, 40, 60, 'gold'],
];
const PORT_Y = [292, 352, 412] as const;

/** RIGHT: the same data, brought to life (ink). */
const SCR = { x: 606, y: 30, w: 326, h: 368 } as const;
const BARS = [30, 44, 38, 60, 76, 104] as const;
const BAR_X0 = 630;
const BAR_STEP = 34;
const BAR_W = 22;
const BASE_Y = 204;
const CARD_X = [622, 722, 822] as const;
const CARD_Y = 232;
const CARD_W = 92;
const CARD_H = 150;
const CARD_TINT = ['#ffe0c7', '#cfe6ff', '#d8f3e4'] as const;

function Brace({ x, y0, y1, flip }: { x: number; y0: number; y1: number; flip?: boolean }) {
  const m = (y0 + y1) / 2;
  const s = flip ? -1 : 1;
  return (
    <path
      className="vis-cint__brace"
      d={`M${x + 14 * s} ${y0} C${x} ${y0} ${x} ${y0 + 10} ${x} ${y0 + 26} L${x} ${m - 16} C${x} ${m - 6} ${x - 6 * s} ${m} ${x - 12 * s} ${m} C${x - 6 * s} ${m} ${x} ${m + 6} ${x} ${m + 16} L${x} ${y1 - 26} C${x} ${y1 - 10} ${x} ${y1} ${x + 14 * s} ${y1}`}
    />
  );
}

function Spark({ r }: { r: number }) {
  const k = r * 0.28;
  return <path className="vis-cint__spark-shape vis-ink-stroke vis-ink-stroke--thin" d={`M0 ${-r} L${k} ${-k} L${r} 0 L${k} ${k} L0 ${r} L${-k} ${k} L${-r} 0 L${-k} ${-k} Z`} />;
}

/** A product picture for each demo card: a trainer, a tote, a bottle. */
function Product({ i }: { i: number }) {
  if (i === 0) {
    return (
      <g transform="scale(0.5) translate(-70 -46)">
        <path d={SHOE_UPPER} className="vis-cint__prod-a vis-ink-stroke" />
        <path d={SHOE_SOLE} className="vis-paper vis-ink-stroke" />
        <path d={SHOE_DETAIL} className="vis-ink-line" />
      </g>
    );
  }
  if (i === 1) {
    return (
      <g>
        <path className="vis-ink-line" d="M-12 -10 C-12 -26 12 -26 12 -10" />
        <path className="vis-cint__prod-b vis-ink-stroke" d="M-22 -10 L22 -10 L26 22 L-26 22 Z" />
        <path className="vis-ink-line vis-ink-line--thin" d="M-14 0 H14" />
      </g>
    );
  }
  return (
    <g>
      <rect x="-6" y="-28" width="12" height="9" className="vis-ink-fill" />
      <path className="vis-cint__prod-c vis-ink-stroke" d="M-8 -19 L8 -19 L8 -12 C16 -8 16 -4 16 2 L16 22 L-16 22 L-16 2 C-16 -4 -16 -8 -8 -12 Z" />
      <rect x="-12" y="0" width="24" height="12" className="vis-paper vis-ink-stroke vis-ink-stroke--thin" />
    </g>
  );
}

/** Cluster, the opening: raw marketplace data through an API, turned into something people want. */
export function ClusterIntro({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { product, feeds, via, role, output } = visualText.clusterIntro;
  const [roleA = role, roleB = ''] = splitTwoLines(role);
  const capW = Math.round(output.length * 13.4 + 44);
  const lastBar = BARS.length - 1;
  const lastX = BAR_X0 + lastBar * BAR_STEP;
  const lastTop = BASE_Y - (BARS[lastBar] ?? 0);
  return (
    <svg
      key={run}
      className={`vis vis-cint${on ? ' is-on' : ''}`}
      viewBox="0 0 950 520"
      role="img"
      aria-label={`${product}: ${feeds.join(' + ')} → ${via} → ${role} → ${output}`}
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
        <linearGradient id={`${id}-arrow`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7fe9ff" />
          <stop offset="0.5" stopColor="#ffcf4a" />
          <stop offset="1" stopColor="#ff7a59" />
        </linearGradient>
        <clipPath id={`${id}-screen`}>
          <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} />
        </clipPath>
      </defs>

      {/* ================= LEFT: powerful, but faceless */}
      <g className="vis-cint__mark">
        <text x="34" y="80" className="vis-cint__word vis-cint__word--shadow">
          {product}
        </text>
        <text x="30" y="76" className="vis-cint__word">
          {product}
        </text>
        <path className="vis-cint__swash" d="M34 88 C90 96 170 92 236 82" />
      </g>

      {/* the two raw feeds, pouring in */}
      {feeds.map((feed, i) => {
        const x = TAG_X[i] ?? 0;
        const cx = x + TAG_W / 2;
        const px = POUR_X[i] ?? cx;
        const lines = splitTwoLines(feed);
        const stream = `M${cx} ${TAG_Y + TAG_H} C${cx} ${TAG_Y + TAG_H + 34} ${px} ${API.y - 34} ${px} ${API.y + 2}`;
        return (
          <g key={feed}>
            <path d={stream} className="vis-cint__stream" />
            <path d={stream} className="vis-cint__bits" style={cssVars({ '--d': `${300 + i * 140}ms` })} />
            <g className="vis-cint__tag" style={cssVars({ '--d': `${180 + i * 120}ms` })}>
              <rect x={x} y={TAG_Y} width={TAG_W} height={TAG_H} rx="6" className="vis-sys" />
              <path className="vis-cint__tag-key" d={`M${x + 10} ${TAG_Y + 8} V${TAG_Y + TAG_H - 8}`} />
              {lines.map((ln, k) => (
                <text key={ln} x={cx + 4} y={TAG_Y + (lines.length > 1 ? 26 + k * 25 : 38)} textAnchor="middle" className="vis-cint__feed">
                  {ln}
                </text>
              ))}
            </g>
          </g>
        );
      })}

      {/* the API block */}
      <g className="vis-cint__api">
        <rect x={API.x} y={API.y} width={API.w} height={API.h} rx="10" className="vis-sys" filter={`url(#${id}-glow)`} />
        <path className="vis-corner" d={`M${API.x - 6} ${API.y + 20} V${API.y - 6} H${API.x + 20} M${API.x + API.w + 6} ${API.y + API.h - 20} V${API.y + API.h + 6} H${API.x + API.w - 20}`} />
        {POUR_X.map((px) => (
          <path key={px} className="vis-cint__inlet" d={`M${px - 16} ${API.y + 1} L${px} ${API.y + 14} L${px + 16} ${API.y + 1}`} />
        ))}
        <path className="vis-cint__diamond" d={`M${API.x + 26} ${API.y + 34} l8 8 l-8 8 l-8 -8 Z`} />
        <text x={API.x + 44} y={API.y + 54} className="vis-cint__via">
          {via}
        </text>
        <g className="vis-cint__leds">
          {[0, 1, 2].map((k) => (
            <circle key={k} cx={API.x + API.w - 70 + k * 22} cy={API.y + 40} r="6" className={k === 0 ? 'vis-cint__led vis-cint__led--on' : 'vis-cint__led'} />
          ))}
        </g>
        <path className="vis-cint__rule" d={`M${API.x + 18} ${API.y + 72} H${API.x + API.w - 18}`} />
        <Brace x={API.x + 30} y0={API.y + 90} y1={API.y + API.h - 18} />
        <Brace x={API.x + API.w - 34} y0={API.y + 90} y1={API.y + API.h - 18} flip />
        {ROWS.map(([ind, kw, vw, tone], k) => {
          const y = API.y + 104 + k * 26;
          const x = API.x + 56 + ind;
          return (
            <g key={k} className="vis-cint__row" style={cssVars({ '--d': `${420 + k * 70}ms` })}>
              <rect x={x} y={y} width={kw} height="9" rx="3" className="vis-cint__key" />
              <circle cx={x + kw + 9} cy={y + 4.5} r="2.6" className="vis-cint__colon" />
              <rect x={x + kw + 18} y={y} width={vw} height="9" rx="3" className={`vis-cint__val vis-cint__val--${tone}`} />
            </g>
          );
        })}
        {/* endpoints */}
        {PORT_Y.map((py) => (
          <g key={py}>
            <path className="vis-cint__stub" d={`M${API.x + API.w} ${py} H${API.x + API.w + 14}`} />
            <circle cx={API.x + API.w + 18} cy={py} r="6" className="vis-cint__port" />
          </g>
        ))}
      </g>

      {/* ================= MIDDLE: the builder */}
      {/* the chunky arrow: raw in, wanted out */}
      <g className="vis-cint__arrow">
        <path className="vis-ink-shadow" d="M354 452 L560 446 L558 428 L600 466 L560 504 L562 486 L356 490 Z" transform="translate(5 5)" />
        <path fill={`url(#${id}-arrow)`} className="vis-ink-stroke vis-ink-stroke--heavy" d="M354 452 L560 446 L558 428 L600 466 L560 504 L562 486 L356 490 Z" />
        <path className="vis-cint__arrow-hi" d="M370 460 L540 455" />
      </g>

      <g className="vis-cint__fig">
        {/* left arm: pulls a raw chunk off an endpoint */}
        <path className="vis-cint__arm-out" d="M410 256 C394 268 390 286 394 298" />
        <path className="vis-cint__arm" d="M410 256 C394 268 390 286 394 298" />
        {/* right arm: sets a finished card into the screen */}
        <path className="vis-cint__arm-out" d="M528 262 C556 294 582 316 606 324" />
        <path className="vis-cint__arm" d="M528 262 C556 294 582 316 606 324" />

        {/* torso */}
        <path className="vis-cint__shirt vis-ink-stroke vis-ink-stroke--heavy" d="M400 268 C398 234 426 216 470 216 C514 216 542 234 540 268 L548 432 L392 432 Z" />
        <path d="M400 268 C398 234 426 216 470 216 C514 216 542 234 540 268 L548 432 L392 432 Z" fill={`url(#${id}-dots)`} opacity="0.3" />
        <path className="vis-cint__shirt-fold" d="M420 300 C424 340 420 380 416 420 M522 300 C518 340 522 380 526 420" />
        {/* neck + collar */}
        <path className="vis-cint__skin vis-ink-stroke" d="M458 196 L482 196 L484 222 L456 222 Z" />
        <path className="vis-paper vis-ink-stroke" d="M444 218 L470 248 L496 218 L486 214 L470 232 L454 214 Z" />
        {/* head */}
        <path className="vis-cint__skin vis-ink-stroke vis-ink-stroke--heavy" d="M432 158 C430 128 448 112 472 112 C498 112 514 130 512 160 C510 186 494 204 472 204 C448 204 434 186 432 158 Z" />
        <path className="vis-cint__skin vis-ink-stroke" d="M432 156 C420 152 418 172 434 176" />
        {/* spot-black hair */}
        <path className="vis-ink-fill" d="M428 154 C422 118 446 100 474 102 C502 102 520 118 516 150 C506 136 492 130 476 134 C468 122 452 128 446 140 C440 136 432 142 428 154 Z" />
        <path className="vis-cint__hair-hi" d="M458 112 C470 108 488 110 498 118" />
        {/* focused face, looking down at the work */}
        <ellipse cx="466" cy="160" rx="4" ry="5" className="vis-ink-fill" />
        <ellipse cx="492" cy="160" rx="4" ry="5" className="vis-ink-fill" />
        <path className="vis-ink-line vis-ink-line--thin" d="M458 148 L472 146 M486 146 L500 149" />
        <path className="vis-ink-line" d="M472 184 C478 188 488 188 494 183" />
        <path className="vis-cint__cheek" d="M452 176 C456 178 460 178 462 176" />

        {/* lanyard + badge */}
        <path className="vis-cint__lanyard" d="M454 220 L462 334 M486 220 L478 334" />
        <g className="vis-cint__badge">
          <rect x="388" y="332" width="164" height="72" rx="8" className="vis-cint__badge-bg" filter={`url(#${id}-glow)`} />
          <rect x="458" y="326" width="24" height="12" rx="3" className="vis-cint__clip" />
          <text x="470" y={roleB ? 362 : 376} textAnchor="middle" className="vis-cint__role">
            {roleA}
          </text>
          {roleB && (
            <text x="470" y="390" textAnchor="middle" className="vis-cint__role">
              {roleB}
            </text>
          )}
        </g>
      </g>

      {/* the raw chunk in the left hand */}
      <g className="vis-cint__chunk">
        <g transform="translate(362 262)">
          <rect width="40" height="34" rx="5" className="vis-sys" />
          <path className="vis-cint__chunk-br" d="M12 6 C6 6 6 12 6 17 C6 20 4 21 2 21 C4 21 6 22 6 25 C6 30 6 28 12 28 M28 6 C34 6 34 12 34 17 C34 20 36 21 38 21 C36 21 34 22 34 25 C34 30 34 28 28 28" />
          <path className="vis-cint__chunk-dot" d="M16 17 H24" />
        </g>
      </g>
      <path className="vis-cint__skin vis-ink-stroke" d="M378 290 C374 302 380 316 394 316 C406 316 410 304 404 294 C400 288 384 284 378 290 Z" />

      {/* ================= RIGHT: the same data, brought to life */}
      <g className="vis-cint__screen">
        <rect x={SCR.x + 9} y={SCR.y + 9} width={SCR.w} height={SCR.h} className="vis-ink-shadow" />
        <g clipPath={`url(#${id}-screen)`}>
          <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} className="vis-paper" />
          <rect x={SCR.x} y={SCR.y} width={SCR.w} height="34" className="vis-cint__bar-top" />
          <rect x={SCR.x} y={SCR.y} width={SCR.w} height="34" fill={`url(#${id}-dots)`} opacity="0.25" />
          {[0, 1, 2].map((k) => (
            <circle key={k} cx={SCR.x + 18 + k * 18} cy={SCR.y + 17} r="5" className="vis-paper vis-ink-stroke vis-ink-stroke--thin" />
          ))}
          <rect x={SCR.x + 120} y={SCR.y + 10} width="150" height="14" rx="7" className="vis-paper vis-ink-stroke vis-ink-stroke--thin" />

          {/* the chart */}
          <rect x={SCR.x + 12} y={SCR.y + 46} width={SCR.w - 24} height={BASE_Y - SCR.y - 34} rx="4" className="vis-cint__chart-bg" />
          <path className="vis-cint__grid" d={`M${BAR_X0 - 8} 120 H${BAR_X0 + BARS.length * BAR_STEP} M${BAR_X0 - 8} 160 H${BAR_X0 + BARS.length * BAR_STEP}`} />
          {BARS.map((h, k) => (
            <rect
              key={k}
              x={BAR_X0 + k * BAR_STEP}
              y={BASE_Y - h}
              width={BAR_W}
              height={h}
              className={`vis-cint__bar${k === lastBar ? ' vis-cint__bar--hi' : ''}`}
              style={cssVars({ '--d': `${1450 + k * 70}ms` })}
            />
          ))}
          <path className="vis-cint__axis" d={`M${BAR_X0 - 10} ${BASE_Y} H${BAR_X0 + BARS.length * BAR_STEP + 4}`} />
          <path
            className="vis-cint__trend"
            pathLength={1}
            d={`M${BAR_X0 + BAR_W / 2} ${BASE_Y - (BARS[0] ?? 0) - 16} ${BARS.map((h, k) => `L${BAR_X0 + k * BAR_STEP + BAR_W / 2} ${BASE_Y - h - 16}`).join(' ')}`}
          />

          {/* the product cards */}
          {CARD_X.map((cx0, k) => {
            const hi = k === 1;
            return (
              <g key={cx0} className={`vis-cint__card${k === 0 ? ' vis-cint__card--placed' : ''}`} style={cssVars({ '--d': `${1550 + k * 120}ms` })}>
                <rect x={cx0} y={CARD_Y} width={CARD_W} height={CARD_H} rx="6" className={`vis-paper vis-ink-stroke${hi ? ' vis-cint__card-hi' : ''}`} />
                <rect x={cx0 + 6} y={CARD_Y + 6} width={CARD_W - 12} height="64" rx="3" fill={CARD_TINT[k]} />
                <g transform={`translate(${cx0 + CARD_W / 2} ${CARD_Y + 40})`}>
                  <Product i={k} />
                </g>
                <path className="vis-cint__scrib" d={`M${cx0 + 10} ${CARD_Y + 88} h${k === 1 ? 64 : 56} M${cx0 + 10} ${CARD_Y + 104} h${k === 2 ? 30 : 42}`} />
                <rect x={cx0 + 10} y={CARD_Y + 116} width="34" height="12" rx="3" className="vis-cint__price" />
                {[0, 1, 2, 3, 4].map((s) => (
                  <path
                    key={s}
                    className={s < (hi ? 5 : 4) ? 'vis-cint__star' : 'vis-cint__star vis-cint__star--off'}
                    d={`M${cx0 + 14 + s * 15} ${CARD_Y + 134} l3 6 l6 1 l-4.5 4 l1 6 l-5.5 -3 l-5.5 3 l1 -6 l-4.5 -4 l6 -1 Z`}
                  />
                ))}
              </g>
            );
          })}
          <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} fill={`url(#${id}-dots)`} opacity="0.06" />
        </g>
        <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} className="vis-cint__frame" />
      </g>

      {/* the right hand, setting the first card in place */}
      <path className="vis-cint__skin vis-ink-stroke" d="M600 314 C610 306 626 308 632 318 C636 326 630 338 618 340 C606 342 596 334 596 326 C596 320 597 317 600 314 Z" />
      <path className="vis-ink-line vis-ink-line--thin" d="M616 316 C620 320 622 326 620 332" />

      {/* the highlighted insight */}
      <g transform={`translate(${lastX + BAR_W / 2} ${lastTop})`}>
        <g className="vis-cint__ring">
          <circle r="20" className="vis-cint__ring-shape" />
        </g>
      </g>
      <g transform={`translate(${SCR.x + SCR.w - 34} ${SCR.y + 78})`}>
        <g className="vis-cint__burst">
          <path
            className="vis-cint__burst-shape vis-ink-stroke"
            d="M0 -34 L9 -15 L29 -22 L19 -5 L36 5 L15 10 L20 31 L3 19 L-9 34 L-10 13 L-31 17 L-17 1 L-32 -12 L-12 -12 L-15 -32 Z"
          />
          <path className="vis-cint__up" d="M0 12 V-12 M-9 -3 L0 -13 L9 -3" />
        </g>
      </g>

      {/* sparkles: people want this */}
      {[
        [588, 52, 0.9],
        [940, 214, 0.8],
        [592, 392, 0.7],
      ].map(([x, y, s], k) => (
        <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
          <g className="vis-cint__spark" style={cssVars({ '--d': `${2350 + k * 110}ms` })}>
            <Spark r={18} />
          </g>
        </g>
      ))}

      {/* the caption */}
      <g transform={`translate(${SCR.x + SCR.w / 2 + 4} 452) rotate(-2)`}>
        <g className="vis-cint__cap">
          <rect x={-capW / 2 + 5} y="-24" width={capW} height="52" className="vis-ink-shadow" />
          <rect x={-capW / 2} y="-29" width={capW} height="52" className="vis-caption" />
          <text y="7" textAnchor="middle" className="vis-cint__cap-txt">
            {output}
          </text>
        </g>
      </g>
    </svg>
  );
}
