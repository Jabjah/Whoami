import { visualText } from '../../content';
import { SHOE_DETAIL, SHOE_SOLE, SHOE_UPPER, splitTwoLines } from './shapes';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './ClusterIntro.css';

/** LEFT: the raw data and the API (System). */
const API = { x: 16, y: 150, w: 280, h: 290 } as const;
const TAG_X = [0, 166] as const;
const TAG_W = 158;
const TAG_Y = 36;
const TAG_H = 62;
/** Where each feed pours into the API block. */
const POUR_X = [96, 216] as const;
/** JSON-like rows inside the block: indent, key width, value width, value tone. */
const ROWS: ReadonlyArray<readonly [number, number, number, 'gold' | 'text']> = [
  [0, 50, 96, 'text'],
  [20, 62, 70, 'gold'],
  [20, 42, 104, 'text'],
  [40, 56, 56, 'gold'],
  [20, 52, 84, 'text'],
  [0, 40, 60, 'gold'],
];
const PORT_Y = [262, 322, 382] as const;

/** RIGHT: the same data, brought to life (ink). */
const SCR = { x: 654, y: 56, w: 280, h: 340 } as const;
const BARS = [26, 38, 34, 52, 66, 92] as const;
const BAR_X0 = SCR.x + 34;
const BAR_STEP = 38;
const BAR_W = 22;
const BASE_Y = SCR.y + 164;
const CARD_W = 80;
const CARD_X = [SCR.x + 10, SCR.x + 100, SCR.x + 190] as const;
const CARD_Y = SCR.y + 184;
const CARD_H = 140;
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

/** A product picture for each demo card: a trainer, a tote, a bottle. */
function Product({ i }: { i: number }) {
  if (i === 0) {
    return (
      <g transform="scale(0.44) translate(-70 -46)">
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
  const { feeds, via, role, output } = visualText.clusterIntro;
  const [roleA = role, roleB = ''] = splitTwoLines(role);
  const capW = Math.round(output.length * 10.2 + 30);
  return (
    <svg
      key={run}
      className={`vis vis-cint${on ? ' is-on' : ''}`}
      viewBox="0 0 950 520"
      role="img"
      aria-label={`${feeds.join(' + ')} → ${via} → ${role} → ${output}`}
    >
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" className="vis-dot" />
        </pattern>
        <clipPath id={`${id}-screen`}>
          <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} />
        </clipPath>
      </defs>

      {/* ================= LEFT: the raw feeds, pouring into the API */}
      {feeds.map((feed, i) => {
        const x = TAG_X[i] ?? 0;
        const cx = x + TAG_W / 2;
        const px = POUR_X[i] ?? cx;
        const lines = splitTwoLines(feed);
        const stream = `M${cx} ${TAG_Y + TAG_H} C${cx} ${TAG_Y + TAG_H + 24} ${px} ${API.y - 24} ${px} ${API.y + 2}`;
        return (
          <g key={feed}>
            <path d={stream} className="vis-cint__stream" />
            <path d={stream} className="vis-cint__bits" style={cssVars({ '--d': `${300 + i * 140}ms` })} />
            <g className="vis-cint__tag" style={cssVars({ '--d': `${180 + i * 120}ms` })}>
              <rect x={x} y={TAG_Y} width={TAG_W} height={TAG_H} rx="6" className="vis-sys" />
              <path className="vis-cint__tag-key" d={`M${x + 10} ${TAG_Y + 8} V${TAG_Y + TAG_H - 8}`} />
              {lines.map((ln, k) => (
                <text key={ln} x={cx + 5} y={TAG_Y + (lines.length > 1 ? 26 + k * 25 : 38)} textAnchor="middle" className="vis-cint__feed">
                  {ln}
                </text>
              ))}
            </g>
          </g>
        );
      })}

      <g className="vis-cint__api">
        <rect x={API.x} y={API.y} width={API.w} height={API.h} rx="10" className="vis-sys" />
        <path className="vis-corner" d={`M${API.x - 6} ${API.y + 20} V${API.y - 6} H${API.x + 20} M${API.x + API.w + 6} ${API.y + API.h - 20} V${API.y + API.h + 6} H${API.x + API.w - 20}`} />
        {POUR_X.map((px) => (
          <path key={px} className="vis-cint__inlet" d={`M${px - 16} ${API.y + 1} L${px} ${API.y + 14} L${px + 16} ${API.y + 1}`} />
        ))}
        <text x={API.x + 26} y={API.y + 56} className="vis-cint__via">
          {via}
        </text>
        <path className="vis-cint__rule" d={`M${API.x + 18} ${API.y + 76} H${API.x + API.w - 18}`} />
        <Brace x={API.x + 28} y0={API.y + 94} y1={API.y + API.h - 20} />
        <Brace x={API.x + API.w - 30} y0={API.y + 94} y1={API.y + API.h - 20} flip />
        {ROWS.map(([ind, kw, vw, tone], k) => {
          const y = API.y + 110 + k * 26;
          const x = API.x + 50 + ind;
          return (
            <g key={k} className="vis-cint__row" style={cssVars({ '--d': `${420 + k * 70}ms` })}>
              <rect x={x} y={y} width={kw} height="9" rx="3" className="vis-cint__key" />
              <circle cx={x + kw + 9} cy={y + 4.5} r="2.6" className="vis-cint__colon" />
              <rect x={x + kw + 18} y={y} width={vw} height="9" rx="3" className={`vis-cint__val vis-cint__val--${tone}`} />
            </g>
          );
        })}
        {PORT_Y.map((py) => (
          <g key={py}>
            <path className="vis-cint__stub" d={`M${API.x + API.w} ${py} H${API.x + API.w + 14}`} />
            <circle cx={API.x + API.w + 18} cy={py} r="6" className="vis-cint__port" />
          </g>
        ))}
      </g>

      {/* ================= MIDDLE: the builder */}
      <g className="vis-cint__arrow">
        <path className="vis-ink-shadow" d="M334 470 H596 V456 L636 479 L596 502 V488 H334 Z" transform="translate(4 4)" />
        <path className="vis-cint__arrow-shape vis-ink-stroke" d="M334 470 H596 V456 L636 479 L596 502 V488 H334 Z" />
      </g>

      <g className="vis-cint__fig">
        {/* left arm: pulls a raw chunk off an endpoint */}
        <path className="vis-cint__arm-out" d="M410 256 C394 268 390 286 394 298" />
        <path className="vis-cint__arm" d="M410 256 C394 268 390 286 394 298" />
        {/* right arm: sets a finished card into the screen */}
        <path className="vis-cint__arm-out" d="M528 262 C560 296 596 320 628 326" />
        <path className="vis-cint__arm" d="M528 262 C560 296 596 320 628 326" />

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
          <rect x="388" y="332" width="164" height="72" rx="8" className="vis-cint__badge-bg" />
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
        <rect x={SCR.x + 8} y={SCR.y + 8} width={SCR.w} height={SCR.h} className="vis-ink-shadow" />
        <g clipPath={`url(#${id}-screen)`}>
          <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} className="vis-paper" />
          <rect x={SCR.x} y={SCR.y} width={SCR.w} height="30" className="vis-cint__bar-top" />
          {[0, 1, 2].map((k) => (
            <circle key={k} cx={SCR.x + 16 + k * 16} cy={SCR.y + 15} r="4.5" className="vis-paper vis-ink-stroke vis-ink-stroke--thin" />
          ))}
          <rect x={SCR.x + 100} y={SCR.y + 8} width="140" height="14" rx="7" className="vis-paper vis-ink-stroke vis-ink-stroke--thin" />

          {/* the chart */}
          <rect x={SCR.x + 10} y={SCR.y + 42} width={SCR.w - 20} height={BASE_Y - SCR.y - 32} rx="4" className="vis-cint__chart-bg" />
          {BARS.map((h, k) => (
            <rect
              key={k}
              x={BAR_X0 + k * BAR_STEP}
              y={BASE_Y - h}
              width={BAR_W}
              height={h}
              className={`vis-cint__bar${k === BARS.length - 1 ? ' vis-cint__bar--hi' : ''}`}
              style={cssVars({ '--d': `${1450 + k * 70}ms` })}
            />
          ))}
          <path className="vis-cint__axis" d={`M${BAR_X0 - 12} ${BASE_Y} H${BAR_X0 + BARS.length * BAR_STEP - 6}`} />

          {/* the product cards */}
          {CARD_X.map((cx0, k) => (
            <g key={cx0} className={`vis-cint__card${k === 0 ? ' vis-cint__card--placed' : ''}`} style={cssVars({ '--d': `${1550 + k * 120}ms` })}>
              <rect x={cx0} y={CARD_Y} width={CARD_W} height={CARD_H} rx="6" className="vis-paper vis-ink-stroke" />
              <rect x={cx0 + 6} y={CARD_Y + 6} width={CARD_W - 12} height="58" rx="3" fill={CARD_TINT[k]} />
              <g transform={`translate(${cx0 + CARD_W / 2} ${CARD_Y + 36})`}>
                <Product i={k} />
              </g>
              <path className="vis-cint__scrib" d={`M${cx0 + 10} ${CARD_Y + 80} h${k === 1 ? 56 : 48} M${cx0 + 10} ${CARD_Y + 95} h${k === 2 ? 28 : 38}`} />
              <rect x={cx0 + 10} y={CARD_Y + 106} width="30" height="11" rx="3" className="vis-cint__price" />
              {[0, 1, 2, 3, 4].map((s) => (
                <path
                  key={s}
                  className={s < 4 + (k === 1 ? 1 : 0) ? 'vis-cint__star' : 'vis-cint__star vis-cint__star--off'}
                  d={`M${cx0 + 13 + s * 13} ${CARD_Y + 122} l2.6 5.2 l5.2 0.9 l-3.9 3.5 l0.9 5.2 l-4.8 -2.6 l-4.8 2.6 l0.9 -5.2 l-3.9 -3.5 l5.2 -0.9 Z`}
                />
              ))}
            </g>
          ))}
        </g>
        <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} className="vis-cint__frame" />
      </g>

      {/* the right hand, setting the first card in place */}
      <path className="vis-cint__skin vis-ink-stroke" d="M622 316 C632 308 648 310 654 320 C658 328 652 340 640 342 C628 344 618 336 618 328 C618 322 619 319 622 316 Z" />
      <path className="vis-ink-line vis-ink-line--thin" d="M638 318 C642 322 644 328 642 334" />

      {/* the caption: a modest label under the screen */}
      <g className="vis-cint__cap">
        <rect x={SCR.x + SCR.w / 2 - capW / 2 + 4} y="420" width={capW} height="36" className="vis-ink-shadow" />
        <rect x={SCR.x + SCR.w / 2 - capW / 2} y="416" width={capW} height="36" className="vis-caption" />
        <text x={SCR.x + SCR.w / 2} y="442" textAnchor="middle" className="vis-cint__cap-txt">
          {output}
        </text>
      </g>
    </svg>
  );
}
