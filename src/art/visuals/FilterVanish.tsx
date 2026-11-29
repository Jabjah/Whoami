import { visualText } from '../../content';
import { SHOE_DETAIL, SHOE_SOLE, SHOE_UPPER } from './shapes';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';

const COLS = 6;
const CARD_W = 112;
const CARD_H = 128;
const GAP = 12;
const X0 = 34;
const ROW_Y = [114, 254] as const;
/** Which cards come from marketplace sellers (their colour attribute is missing). */
const TAGGED = new Set([1, 4, 6, 9]);
const SHOE_FILLS = ['#8b4fe0', '#a05ac9', '#6a3fb5', '#b07cd8'] as const;
const PHOTO_FILLS = ['#f3e2c7', '#dff3ef', '#fde3d8', '#e6ecff'] as const;
const CHIP_X = 44;
const CHIP_Y = 72;
const CHIP_H = 36;

/** Widest a tag may be: the card less a small inset on each side. */
const TAG_MAX_W = CARD_W - 8;

function Tag({ label, ghost }: { label: string; ghost?: boolean }) {
  const natural = label.length * 9;
  const textW = Math.min(natural, TAG_MAX_W - 8);
  const w = Math.min(natural + 12, TAG_MAX_W);
  return (
    <g transform="translate(4 5)">
      <rect width={w} height="25" rx="3" className={ghost ? 'vis-vanish__tag-ghost' : 'vis-vanish__tag'} />
      <text
        x={w / 2}
        y="19"
        textAnchor="middle"
        textLength={textW}
        lengthAdjust="spacingAndGlyphs"
        className={ghost ? 'vis-vanish__tag-ghost-txt' : 'vis-vanish__tag-txt'}
      >
        {label}
      </text>
    </g>
  );
}

/** Chapter 2, the problem: a colour filter switches on and the marketplace products drop out of the grid. */
export function FilterVanish({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { filter, tag, caption } = visualText.filterVanish;
  const chipW = filter.length * 11 + 58;
  const capW = caption.length * 13.6 + 44;
  const cards = Array.from({ length: COLS * ROW_Y.length }, (_, i) => ({
    i,
    x: X0 + (i % COLS) * (CARD_W + GAP),
    y: ROW_Y[Math.floor(i / COLS)] ?? 0,
    tagged: TAGGED.has(i),
  }));
  let goneOrder = 0;
  return (
    <svg
      key={run}
      className={`vis vis-vanish${on ? ' is-on' : ''}`}
      viewBox="0 0 800 450"
      role="img"
      aria-label={`${filter}: ${caption}`}
    >
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" className="vis-dot" />
        </pattern>
      </defs>

      {/* the retailer's listing page */}
      <rect x="30" y="22" width="752" height="376" className="vis-ink-shadow" />
      <rect x="24" y="16" width="752" height="376" className="vis-paper" />
      <rect x="24" y="16" width="752" height="44" className="vis-vanish__header" />
      <circle cx="56" cy="38" r="12" className="vis-vanish__logo" />
      <rect x="76" y="33" width="64" height="10" rx="5" className="vis-vanish__header-ink" />
      <rect x="290" y="28" width="300" height="20" rx="10" className="vis-paper" />
      <circle cx="574" cy="37" r="5" className="vis-vanish__mag" />
      <path className="vis-vanish__mag" d="M578 41 L583 46" />
      <path className="vis-vanish__cart" d="M714 30 H720 L726 44 H744 L748 34 H723 M728 49 h0.1 M742 49 h0.1" />

      {/* other filters, untouched */}
      {[90, 76, 100].map((w, k, arr) => {
        const x = CHIP_X + chipW + 14 + arr.slice(0, k).reduce((a, b) => a + b + 12, 0);
        return (
          <g key={k}>
            <rect x={x} y={CHIP_Y} width={w} height={CHIP_H} rx={CHIP_H / 2} className="vis-vanish__chip-off" />
            <path className="vis-vanish__chip-scrib" d={`M${x + 14} ${CHIP_Y + 18} h${w - 44}`} />
            <path className="vis-ink-line vis-ink-line--thin" d={`M${x + w - 22} ${CHIP_Y + 15} l5 5 l5 -5`} />
          </g>
        );
      })}

      {/* the filter chip: off, then on */}
      <g className="vis-vanish__chip-was">
        <rect x={CHIP_X} y={CHIP_Y} width={chipW} height={CHIP_H} rx={CHIP_H / 2} className="vis-vanish__chip-off vis-vanish__chip-off--main" />
        <circle cx={CHIP_X + 20} cy={CHIP_Y + 18} r="9" className="vis-vanish__box-off" />
        <text x={CHIP_X + 38} y={CHIP_Y + 26} className="vis-vanish__chip-txt vis-vanish__chip-txt--off">
          {filter}
        </text>
      </g>
      <g className="vis-vanish__chip-on">
        <rect x={CHIP_X} y={CHIP_Y} width={chipW} height={CHIP_H} rx={CHIP_H / 2} className="vis-vanish__chip" />
        <circle cx={CHIP_X + 20} cy={CHIP_Y + 18} r="10" className="vis-paper" />
        <path className="vis-vanish__tick" d={`M${CHIP_X + 15} ${CHIP_Y + 18} l4 4 l7 -8`} />
        <text x={CHIP_X + 38} y={CHIP_Y + 26} className="vis-vanish__chip-txt">
          {filter}
        </text>
      </g>
      <circle cx={CHIP_X + chipW - 20} cy={CHIP_Y + 18} r="20" className="vis-vanish__ripple" />

      {/* the product grid */}
      {cards.map((c) => {
        const shoe = SHOE_FILLS[c.i % SHOE_FILLS.length];
        const photo = PHOTO_FILLS[(c.i * 3) % PHOTO_FILLS.length];
        const order = c.tagged ? goneOrder++ : 0;
        const body = (
          <>
            <rect x="3" y="4" width={CARD_W} height={CARD_H} rx="6" className="vis-ink-shadow" />
            <rect width={CARD_W} height={CARD_H} rx="6" className="vis-paper vis-ink-stroke vis-ink-stroke--thin" />
            <rect x="6" y="6" width={CARD_W - 12} height="72" rx="3" fill={photo} />
            <g transform={`translate(${CARD_W / 2} 44) scale(0.6) translate(-70 -46)`}>
              <path d={SHOE_UPPER} fill={shoe} className="vis-ink-stroke" />
              <path d={SHOE_SOLE} className="vis-paper vis-ink-stroke" />
              <path d={SHOE_DETAIL} className="vis-ink-line" />
            </g>
            {c.tagged ? (
              <>
                <circle cx="18" cy="94" r="10" className="vis-vanish__swatch-missing" />
                <text x="18" y="100.5" textAnchor="middle" className="vis-vanish__q">
                  ?
                </text>
              </>
            ) : (
              <circle cx="18" cy="94" r="8.5" fill={shoe} className="vis-ink-stroke vis-ink-stroke--thin" />
            )}
            <path className="vis-vanish__name" d={`M34 94 h${50 + ((c.i * 7) % 4) * 6}`} />
            <rect x="10" y="108" width={34 + ((c.i * 5) % 3) * 6} height="9" rx="2" className="vis-ink-fill" />
            {c.tagged && <Tag label={tag} />}
          </>
        );
        return (
          <g key={c.i} transform={`translate(${c.x} ${c.y})`}>
            {c.tagged ? (
              <>
                <g className="vis-vanish__hole" style={cssVars({ '--d': `${1150 + order * 130}ms` })}>
                  <rect width={CARD_W} height={CARD_H} rx="6" className="vis-vanish__hole-frame" />
                  <Tag label={tag} ghost />
                  <circle cx={CARD_W / 2} cy="70" r="16" className="vis-vanish__hole-ring" />
                  <text x={CARD_W / 2} y="78" textAnchor="middle" className="vis-vanish__hole-q">
                    ?
                  </text>
                </g>
                <g className="vis-vanish__card vis-vanish__card--gone" style={cssVars({ '--d': `${650 + order * 130}ms` })}>
                  {body}
                </g>
              </>
            ) : (
              <g className="vis-vanish__card">{body}</g>
            )}
          </g>
        );
      })}

      <rect x="24" y="16" width="752" height="376" className="vis-ink-stroke vis-ink-stroke--heavy vis-nofill" />

      {/* the cursor that flips the filter on */}
      <g transform={`translate(${CHIP_X + chipW - 20} ${CHIP_Y + 18})`}>
        <g className="vis-vanish__cursor">
          <path d="M2 3 L2 33 L10 26 L16 39 L22 36 L16 24 L27 24 Z" className="vis-ink-shadow" />
          <path d="M0 0 L0 30 L8 23 L14 36 L20 33 L14 21 L25 21 Z" className="vis-paper vis-ink-stroke vis-ink-stroke--thin" />
        </g>
      </g>

      {/* caption */}
      <g transform="translate(400 420) rotate(-1.5)">
        <g className="vis-vanish__caption">
          <rect x={-capW / 2 + 4} y="-21" width={capW} height="48" className="vis-ink-shadow" />
          <rect x={-capW / 2} y="-25" width={capW} height="48" className="vis-caption" />
          <text y="10" textAnchor="middle" className="vis-caption__txt vis-vanish__caption-txt">
            {caption}
          </text>
        </g>
      </g>
    </svg>
  );
}
