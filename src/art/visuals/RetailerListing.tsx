import type { ReactNode } from 'react';
import { SHOE_DETAIL, SHOE_SOLE, SHOE_UPPER } from './shapes';
import { cssVars } from './SlideBuilder';
import './visuals.css';
import './RetailerListing.css';

/*
 * The retailer's listing page shared by FilterVanish (products drop out) and
 * PushLive (products come back). Drawn in local units: page + sales indicator
 * span LISTING_W × LIST.h; each visual places (and may scale) the group.
 */
export const LIST = { w: 490, h: 384, header: 40, cols: 4, cardW: 104, cardH: 128, gap: 12, x0: 19 } as const;
export const ROW_Y = [98, 238] as const;
export const CHIP = { x: 14, y: 50, h: 34 } as const;
/** Grid indices of the marketplace cards, in the order they vanish / return. */
export const MARKET = [1, 3, 4, 6] as const;
export const IND = { x: 506, y: 98, w: 134, h: 268 } as const;
export const LISTING_W = IND.x + IND.w;

const SHOE_FILLS = ['#8b4fe0', '#a05ac9', '#6a3fb5', '#b07cd8'] as const;
const PHOTO_FILLS = ['#f3e2c7', '#dff3ef', '#fde3d8', '#e6ecff'] as const;
const PILL_W = [18, 26, 16] as const;

export function cardPos(i: number): { x: number; y: number } {
  return {
    x: LIST.x0 + (i % LIST.cols) * (LIST.cardW + LIST.gap),
    y: ROW_Y[Math.floor(i / LIST.cols)] ?? 0,
  };
}

export function chipWidth(filter: string): number {
  return Math.round(filter.length * 11 + 58);
}

function Tag({ label }: { label: string }) {
  const max = LIST.cardW - 10;
  const natural = label.length * 10;
  const w = Math.min(natural + 12, max);
  return (
    <g transform="translate(5 5)">
      <rect width={w} height="26" rx="3" className="vis-vanish__tag" />
      <text x={w / 2} y="20" textAnchor="middle" textLength={Math.min(natural, w - 8)} lengthAdjust="spacingAndGlyphs" className="vis-vanish__tag-txt">
        {label}
      </text>
    </g>
  );
}

function Shoe({ fill, ghost }: { fill?: string; ghost?: boolean }) {
  return (
    <g transform={`translate(${LIST.cardW / 2} 38) scale(0.56) translate(-70 -46)`}>
      {ghost ? (
        <>
          <path d={SHOE_UPPER} className="vis-shop__ghost" />
          <path d={SHOE_SOLE} className="vis-shop__ghost" />
        </>
      ) : (
        <>
          <path d={SHOE_UPPER} fill={fill} className="vis-ink-stroke" />
          <path d={SHOE_SOLE} className="vis-paper vis-ink-stroke" />
          <path d={SHOE_DETAIL} className="vis-ink-line" />
        </>
      )}
    </g>
  );
}

/**
 * One product card. `missing`: marketplace card without structured attributes
 * (no colour, empty attribute pills). `complete`: the same card with its data
 * filled in and a green tick. `plain`: a first-party card.
 */
export function ProductCard({ i, state, tag }: { i: number; state: 'plain' | 'missing' | 'complete'; tag?: string }) {
  const shoe = SHOE_FILLS[i % SHOE_FILLS.length];
  const photo = PHOTO_FILLS[(i * 3) % PHOTO_FILLS.length];
  const has = state !== 'missing';
  let px = 10;
  return (
    <>
      <rect x="3" y="4" width={LIST.cardW} height={LIST.cardH} rx="6" className="vis-ink-shadow" />
      <rect width={LIST.cardW} height={LIST.cardH} rx="6" className={`vis-paper vis-ink-stroke vis-ink-stroke--thin${state === 'complete' ? ' vis-shop__card-ok' : ''}`} />
      <rect x="6" y="6" width={LIST.cardW - 12} height="62" rx="3" fill={photo} />
      <Shoe fill={shoe} />
      {has ? (
        <circle cx="17" cy="84" r="8.5" fill={shoe} className="vis-ink-stroke vis-ink-stroke--thin" />
      ) : (
        <>
          <circle cx="17" cy="84" r="9.5" className="vis-vanish__swatch-missing" />
          <text x="17" y="90.5" textAnchor="middle" className="vis-vanish__q">
            ?
          </text>
        </>
      )}
      <path className="vis-vanish__name" d={`M32 84 h${44 + ((i * 7) % 4) * 6}`} />
      <rect x="10" y="98" width={30 + ((i * 5) % 3) * 6} height="8" rx="2" className="vis-ink-fill" />
      {PILL_W.map((w) => {
        const x = px;
        px += w + 5;
        return <rect key={x} x={x} y="113" width={w} height="7" rx="3.5" className={has ? 'vis-shop__pill' : 'vis-shop__pill vis-shop__pill--empty'} />;
      })}
      {tag && <Tag label={tag} />}
    </>
  );
}

/** A tick badge for a card whose data is now complete (drawn in card coordinates). */
export function TickBadge() {
  return (
    <>
      <circle cx={LIST.cardW - 18} cy="62" r="14" className="vis-shop__tick-bg" />
      <path className="vis-shop__tick" d={`M${LIST.cardW - 25} 62 l5 5 l9 -10`} />
    </>
  );
}

/** What is left in a slot once its card has gone: a ghost of the product. */
export function GhostSlot() {
  return (
    <>
      <rect width={LIST.cardW} height={LIST.cardH} rx="6" className="vis-shop__hole" />
      <Shoe ghost />
    </>
  );
}

/** A red comic stamp across a vacated slot, plus a crossed-out cart. */
export function LostStamp({ label, className, d }: { label: string; className?: string; d?: number }) {
  const w = LIST.cardW - 10;
  return (
    <>
      <g transform={`translate(${LIST.cardW / 2} 58) rotate(-12)`}>
        <g className={className} style={d === undefined ? undefined : cssVars({ '--d': `${d}ms` })}>
          <rect x={-w / 2} y="-19" width={w} height="38" rx="3" className="vis-shop__stamp" />
          <rect x={-w / 2 + 4} y="-15" width={w - 8} height="30" rx="2" className="vis-shop__stamp-in" />
          <text y="9" textAnchor="middle" textLength={w - 18} lengthAdjust="spacingAndGlyphs" className="vis-shop__stamp-txt">
            {label}
          </text>
        </g>
      </g>
      <g transform={`translate(${LIST.cardW / 2 - 17} 92)`}>
        <g className={className} style={d === undefined ? undefined : cssVars({ '--d': `${d + 120}ms` })}>
          <path className="vis-shop__nocart" d="M0 4 H6 L12 20 H28 L32 9 H9 M14 27 h0.1 M26 27 h0.1" />
          <path className="vis-shop__nocart-x" d="M2 -1 L34 29" />
        </g>
      </g>
    </>
  );
}

/** The filter chip, drawn switched on. */
export function ChipOn({ filter }: { filter: string }) {
  const w = chipWidth(filter);
  return (
    <>
      <rect x={CHIP.x} y={CHIP.y} width={w} height={CHIP.h} rx={CHIP.h / 2} className="vis-vanish__chip" />
      <circle cx={CHIP.x + 19} cy={CHIP.y + CHIP.h / 2} r="10" className="vis-paper" />
      <path className="vis-vanish__tick" d={`M${CHIP.x + 14} ${CHIP.y + 17} l4 4 l7 -8`} />
      <text x={CHIP.x + 36} y={CHIP.y + 25} className="vis-vanish__chip-txt">
        {filter}
      </text>
    </>
  );
}

/** The listing page frame: header, untouched filters, the given chip and grid. */
export function ListingPage({ filter, chip, children }: { filter: string; chip: ReactNode; children: ReactNode }) {
  const chipW = chipWidth(filter);
  return (
    <g>
      <rect x="6" y="6" width={LIST.w} height={LIST.h} className="vis-ink-shadow" />
      <rect width={LIST.w} height={LIST.h} className="vis-paper" />
      <rect width={LIST.w} height={LIST.header} className="vis-vanish__header" />
      <circle cx="26" cy="20" r="11" className="vis-vanish__logo" />
      <rect x="44" y="15" width="52" height="10" rx="5" className="vis-vanish__header-ink" />
      <rect x="150" y="10" width="220" height="20" rx="10" className="vis-paper" />
      <circle cx="354" cy="19" r="5" className="vis-vanish__mag" />
      <path className="vis-vanish__mag" d="M358 23 L363 28" />
      <path className="vis-vanish__cart" d="M428 12 H434 L440 26 H458 L462 16 H437 M442 31 h0.1 M456 31 h0.1" />
      {[84, 96].map((w, k, arr) => {
        const x = CHIP.x + chipW + 12 + arr.slice(0, k).reduce((a, b) => a + b + 10, 0);
        return (
          <g key={k}>
            <rect x={x} y={CHIP.y} width={w} height={CHIP.h} rx={CHIP.h / 2} className="vis-vanish__chip-off" />
            <path className="vis-vanish__chip-scrib" d={`M${x + 14} ${CHIP.y + 17} h${w - 44}`} />
            <path className="vis-ink-line vis-ink-line--thin" d={`M${x + w - 22} ${CHIP.y + 14} l5 5 l5 -5`} />
          </g>
        );
      })}
      {chip}
      {children}
      <rect width={LIST.w} height={LIST.h} className="vis-ink-stroke vis-ink-stroke--heavy vis-nofill" />
    </g>
  );
}

const LEVELS = 5;
const STEP_H = 24;
const CH_X0 = 16;
const CH_X1 = IND.w - 16;

/**
 * The compact sales indicator: a coin and a cart over a line that steps down
 * (or up) once per card, ending in a red (or green) arrow. `steps` holds the
 * animation delay of each step; motion is applied by the caller's CSS through
 * the vis-shop__step / vis-shop__arrow classes.
 */
export function SalesIndicator({ dir, steps, arrowDelay }: { dir: 'down' | 'up'; steps: readonly number[]; arrowDelay: number }) {
  const top = 82;
  const yAt = (k: number) => (dir === 'down' ? top + k * STEP_H : top + (LEVELS - 1 - k) * STEP_H);
  const dx = (CH_X1 - CH_X0) / LEVELS;
  const xAt = (k: number) => CH_X0 + k * dx;
  const pieces = Array.from({ length: LEVELS }, (_, k) =>
    k === 0 ? `M${xAt(0)} ${yAt(0)} H${xAt(1)}` : `M${xAt(k)} ${yAt(k - 1)} V${yAt(k)} H${xAt(k + 1)}`,
  );
  const lastY = yAt(LEVELS - 1);
  const tone = dir === 'down' ? 'bad' : 'good';
  return (
    <g transform={`translate(${IND.x} ${IND.y})`}>
      <rect width={IND.w} height={IND.h} rx="8" className="vis-sys" />
      <path className="vis-corner" d={`M-5 18 V-5 H18 M${IND.w + 5} ${IND.h - 18} V${IND.h + 5} H${IND.w - 18}`} />
      {/* a coin and a cart: this is sales */}
      <circle cx="36" cy="32" r="15" className="vis-shop__coin" />
      <circle cx="36" cy="32" r="9" className="vis-shop__coin-ring" />
      <path className="vis-shop__ind-cart" d="M66 22 H72 L78 38 H96 L100 27 H75 M80 45 h0.1 M94 45 h0.1" />
      <path className="vis-shop__rule" d={`M12 60 H${IND.w - 12}`} />
      {Array.from({ length: LEVELS }, (_, k) => (
        <path key={k} className="vis-shop__grid" d={`M${CH_X0} ${top + k * STEP_H} H${CH_X1}`} />
      ))}
      {pieces.map((d, k) => (
        <path
          key={k}
          d={d}
          pathLength={1}
          className={`vis-shop__step vis-shop__step--${tone}`}
          style={cssVars({ '--d': `${k === 0 ? 150 : (steps[k - 1] ?? 0)}ms` })}
        />
      ))}
      <circle cx={xAt(LEVELS)} cy={lastY} r="6" className={`vis-shop__end vis-shop__end--${tone}`} style={cssVars({ '--d': `${steps[steps.length - 1] ?? 0}ms` })} />
      <g transform={`translate(${IND.w / 2} 232)`}>
        <g className="vis-shop__arrow" style={cssVars({ '--d': `${arrowDelay}ms` })}>
          <path
            className={`vis-ink-stroke vis-shop__arrow-shape vis-shop__arrow-shape--${tone}`}
            d={dir === 'down' ? 'M-12 -26 H12 V0 H26 L0 28 L-26 0 H-12 Z' : 'M-12 26 H12 V0 H26 L0 -28 L-26 0 H-12 Z'}
          />
        </g>
      </g>
    </g>
  );
}
