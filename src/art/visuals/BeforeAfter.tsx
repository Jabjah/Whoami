import type { ReactElement } from 'react';
import { visualText } from '../../content';
import { Icon } from '../Icon';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './BeforeAfter.css';

/* viewBox 1040×544: 1 unit ≈ 1 stage px in the panel's visual slot. Two columns, old world → new world. */
const W = 1040;
const H = 544;

/** The two columns and the gutter between them (where the arrows sit). */
const COL_W = 466;
const LEFT = 10;
const RIGHT = W - 10 - COL_W;
const CX = W / 2;

const TITLE_Y = 42;
/** Flow: icon boxes, then a one- or two-line label under each. */
const BOX = 52;
const BOX_Y = 62;
const LABEL_Y = BOX_Y + BOX + 24;
const LABEL_LH = 21;

/** Rows: a category label on a thin rule, then the before card → after card. */
const ROW_Y0 = 186;
const ROW_STEP = 94;
const CARD_DY = 26;
const CARD_H = 54;
const CARD_PAD = 16;

const CAPTION = { w: 800, h: 44, y: 492 } as const;

/** Timings (ms): old column, the sweep, the new column lights up, rows pair off, caption. */
const T = { old: 0, sweep: 480, light: 820, row: 1250, rowStep: 360, caption: 2450 } as const;

/** Small line glyphs on the 24px Icon grid, for steps Icon does not draw. */
const GLYPHS: Record<string, ReactElement> = {
  shopper: (
    <>
      <circle cx="12" cy="7.5" r="3.75" />
      <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  search: (
    <>
      <circle cx="9.5" cy="9.5" r="6" />
      <path d="m14 14 6.5 6.5" />
      <path d="M6.5 8h6M7.5 10.5h4" />
    </>
  ),
  catalog: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.2" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.2" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.2" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.2" />
    </>
  ),
  buy: (
    <>
      <path d="M2.5 3.5h3l2.4 11.2h11l2-8.2H6.6" />
      <circle cx="9.5" cy="19.5" r="1.6" />
      <circle cx="17.5" cy="19.5" r="1.6" />
    </>
  ),
};

function Glyph({ name, size }: { name: string; size: number }) {
  if (name === 'agent') return <Icon name="agent" size={size} />;
  if (name === 'page') return <Icon name="web" size={size} />;
  const glyph = GLYPHS[name];
  if (!glyph) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {glyph}
    </svg>
  );
}

interface Step {
  icon: string;
  label: readonly string[];
}

/** One column's header and its "who reads what" flow. */
function Column({ x, title, flow, bright }: { x: number; title: string; flow: readonly Step[]; bright: boolean }) {
  const step = COL_W / flow.length;
  const mod = bright ? 'new' : 'old';
  return (
    <>
      <text className={`vis-ba__title vis-ba__title--${mod}`} x={x + COL_W / 2} y={TITLE_Y} textAnchor="middle">
        {title}
      </text>
      {flow.map((s, i) => {
        const cx = x + step * (i + 0.5);
        const key = bright && (s.icon === 'agent' || s.icon === 'catalog');
        return (
          <g key={`${s.icon}-${i}`}>
            {i > 0 && (
              <path
                className={`vis-ba__flow-arrow vis-ba__flow-arrow--${mod}`}
                d={`M${cx - step + BOX / 2 + 10} ${BOX_Y + BOX / 2} H${cx - BOX / 2 - 10} m-7 -6 l7 6 l-7 6`}
              />
            )}
            <rect
              className={`vis-ba__node vis-ba__node--${mod}${key ? ' vis-ba__node--key' : ''}`}
              x={cx - BOX / 2}
              y={BOX_Y}
              width={BOX}
              height={BOX}
              rx={6}
            />
            <g
              className={`vis-ba__glyph vis-ba__glyph--${mod}${key ? ' vis-ba__glyph--key' : ''}`}
              transform={`translate(${cx - 17} ${BOX_Y + BOX / 2 - 17})`}
            >
              <Glyph name={s.icon} size={34} />
            </g>
            {s.label.map((line, j) => (
              <text
                key={line}
                className={`vis-ba__step vis-ba__step--${mod}`}
                x={cx}
                y={LABEL_Y + j * LABEL_LH}
                textAnchor="middle"
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </>
  );
}

/** "The catalog becomes the retailer's voice": e-commerce today → agentic commerce, three pairs. */
export function BeforeAfter({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { before, after, rows, caption } = visualText.beforeAfter;

  return (
    <svg
      key={run}
      className={`vis vis-ba${on ? ' is-on' : ''}`}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${before.title} → ${after.title}. ${rows
        .map((r) => `${r.label}: ${r.before} → ${r.after}`)
        .join(' ')} ${caption}`}
    >
      <defs>
        <filter id={`${id}-glow`} x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* the divide between the two worlds */}
      <path className="vis-ba__divide" d={`M${CX} 10 V${ROW_Y0 - 14}`} />

      {/* LEFT: the old world */}
      <g className="vis-ba__old" style={cssVars({ '--d': `${T.old}ms` })}>
        <Column x={LEFT} title={before.title} flow={before.flow} bright={false} />
      </g>

      {/* the arrow sweeps across the divide */}
      <g className="vis-ba__sweep-g" style={cssVars({ '--d': `${T.sweep}ms` })}>
        <path
          className="vis-ba__sweep"
          d={`M${LEFT + COL_W + 8} ${BOX_Y + BOX / 2} H${RIGHT - 14}`}
          pathLength={1}
        />
        <path
          className="vis-ba__sweep-head"
          d={`M${RIGHT - 26} ${BOX_Y + BOX / 2 - 14} L${RIGHT - 8} ${BOX_Y + BOX / 2} L${RIGHT - 26} ${BOX_Y + BOX / 2 + 14} Z`}
        />
      </g>

      {/* RIGHT: where things are going, lit up */}
      <g className="vis-ba__new" style={cssVars({ '--d': `${T.light}ms` })}>
        <rect
          className="vis-ba__halo"
          x={RIGHT - 6}
          y={6}
          width={COL_W + 12}
          height={ROW_Y0 - 16}
          rx={10}
          filter={`url(#${id}-glow)`}
        />
        <Column x={RIGHT} title={after.title} flow={after.flow} bright />
      </g>

      {/* the three pairs, top to bottom */}
      {rows.map((r, i) => {
        const y = ROW_Y0 + i * ROW_STEP;
        const cardY = y + CARD_DY;
        const mid = cardY + CARD_H / 2;
        const d = T.row + i * T.rowStep;
        return (
          <g key={r.label}>
            <g className="vis-ba__row-before" style={cssVars({ '--d': `${d}ms` })}>
              <path className="vis-ba__rule" d={`M${LEFT} ${y + 9} H${CX - 72} M${CX + 72} ${y + 9} H${RIGHT + COL_W}`} />
              <text className="vis-ba__cat" x={CX} y={y + 15} textAnchor="middle">
                {r.label}
              </text>
              <rect className="vis-ba__card vis-ba__card--old" x={LEFT} y={cardY} width={COL_W} height={CARD_H} rx={6} />
              <text className="vis-ba__before" x={LEFT + CARD_PAD} y={mid + 8}>
                {r.before}
              </text>
            </g>
            <g className="vis-ba__row-after" style={cssVars({ '--d': `${d + 200}ms` })}>
              <path
                className="vis-ba__row-arrow"
                d={`M${LEFT + COL_W + 12} ${mid} H${RIGHT - 14} m-9 -8 l9 8 l-9 8`}
              />
              <rect className="vis-ba__card vis-ba__card--new" x={RIGHT} y={cardY} width={COL_W} height={CARD_H} rx={6} />
              <text className="vis-ba__after" x={RIGHT + CARD_PAD} y={mid + 8}>
                {r.after}
              </text>
            </g>
          </g>
        );
      })}

      {/* the caption, in the comic's yellow */}
      <g className="vis-ba__caption" style={cssVars({ '--d': `${T.caption}ms` })}>
        <rect className="vis-caption" x={CX - CAPTION.w / 2} y={CAPTION.y} width={CAPTION.w} height={CAPTION.h} />
        <text className="vis-caption__txt vis-ba__caption-txt" x={CX} y={CAPTION.y + 31} textAnchor="middle">
          {caption}
        </text>
      </g>
    </svg>
  );
}
