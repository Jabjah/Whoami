import { visualText } from '../../content';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './BeforeAfter.css';

/* viewBox 1040×544: 1 unit ≈ 1 stage px in the panel's visual slot. Two columns: today → agentic. */
const W = 1040;
const H = 544;

/** The two columns and the gutter between them (where the arrows sit). */
const COL_W = 456;
const LEFT = 16;
const RIGHT = W - 16 - COL_W;

const TITLE_Y = 78;
const ROW_Y0 = 124;
const ROW_STEP = 132;
const CARD_H = 104;
const CARD_PAD = 26;

/** Timings (ms): old column, the new column lights up, rows pair off. */
const T = { old: 0, light: 420, row: 760, rowStep: 320 } as const;

/** "The catalog becomes the retailer's voice": e-commerce today → agentic commerce, three points each. */
export function BeforeAfter({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { before, after, rows } = visualText.beforeAfter;

  return (
    <svg
      key={run}
      className={`vis vis-ba${on ? ' is-on' : ''}`}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${before.title}: ${rows.map((r) => r.before).join(' ')} ${after.title}: ${rows
        .map((r) => r.after)
        .join(' ')}`}
    >
      <defs>
        <filter id={`${id}-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* LEFT: the old world */}
      <g className="vis-ba__old" style={cssVars({ '--d': `${T.old}ms` })}>
        <text className="vis-ba__title vis-ba__title--old" x={LEFT + COL_W / 2} y={TITLE_Y} textAnchor="middle">
          {before.title}
        </text>
      </g>

      {/* RIGHT: where things are going, lit up */}
      <g className="vis-ba__new" style={cssVars({ '--d': `${T.light}ms` })}>
        <rect
          className="vis-ba__halo"
          x={RIGHT - 14}
          y={18}
          width={COL_W + 28}
          height={H - 36}
          rx={12}
          filter={`url(#${id}-glow)`}
        />
        <text className="vis-ba__title vis-ba__title--new" x={RIGHT + COL_W / 2} y={TITLE_Y} textAnchor="middle">
          {after.title}
        </text>
      </g>

      {/* the three pairs, top to bottom */}
      {rows.map((r, i) => {
        const y = ROW_Y0 + i * ROW_STEP;
        const mid = y + CARD_H / 2;
        const d = T.row + i * T.rowStep;
        return (
          <g key={r.after}>
            <g className="vis-ba__row-before" style={cssVars({ '--d': `${d}ms` })}>
              <rect className="vis-ba__card vis-ba__card--old" x={LEFT} y={y} width={COL_W} height={CARD_H} rx={8} />
              <text className="vis-ba__before" x={LEFT + CARD_PAD} y={mid + 10}>
                {r.before}
              </text>
            </g>
            <g className="vis-ba__row-after" style={cssVars({ '--d': `${d + 200}ms` })}>
              <path
                className="vis-ba__row-arrow"
                d={`M${LEFT + COL_W + 16} ${mid} H${RIGHT - 30} m-11 -10 l11 10 l-11 10`}
              />
              <rect className="vis-ba__card vis-ba__card--new" x={RIGHT} y={y} width={COL_W} height={CARD_H} rx={8} />
              <text className="vis-ba__after" x={RIGHT + CARD_PAD} y={mid + 11}>
                {r.after}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
