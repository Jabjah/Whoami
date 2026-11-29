import { visualText } from '../../content';
import { ChipOn, GhostSlot, LIST, ListingPage, LostStamp, MARKET, ProductCard, SalesIndicator, TickBadge, cardPos } from './RetailerListing';
import { splitTwoLines } from './shapes';
import { cssVars, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './PushLive.css';

/** The listing page sits on the right (same page as FilterVanish, at 1:1). */
const PG = { x: 300, y: 50 } as const;
/** The System card on the left. */
const SRC = { x: 12, y: 50, w: 162, h: 384 } as const;
/** Pipe centre line, level with the middle of the product grid. */
const PIPE_Y = 282;
const PIPE_X0 = SRC.x + SRC.w;
const PIPE_X1 = PG.x;
const SW_X = (PIPE_X0 + PIPE_X1) / 2;
const COUNT = LIST.cols * 2;
/** When each marketplace card pops back in (ms), in MARKET order. */
const BACK = MARKET.map((_, k) => 1050 + k * 230);
const TICK = BACK.map((d) => d + 220);
const ARROW_AT = (TICK[TICK.length - 1] ?? 0) + 300;
/** Catalog rows on the System card: key width, value width (0 = colour swatch). */
const ROWS: ReadonlyArray<readonly [number, number]> = [
  [34, 0],
  [44, 46],
  [30, 56],
  [40, 38],
  [34, 50],
];

/** The product beat: structured catalog data pushed through the marketplace APIs; the missing products come back. */
export function PushLive({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const { from, via, to, caption } = visualText.pushLive;
  const { filter, tag, lost } = visualText.filterVanish;
  const fromLines = splitTwoLines(from);
  const viaLines = splitTwoLines(via);
  const toW = Math.round(to.length * 12.2 + 30);
  const capW = Math.round(caption.length * 13.6 + 48);
  return (
    <svg
      key={run}
      className={`vis vis-push${on ? ' is-on' : ''}`}
      viewBox="0 0 950 520"
      role="img"
      aria-label={`${from} → ${via} → ${to}: ${caption}`}
    >
      {/* ================= LEFT: the structured catalog (System) */}
      <g className="vis-push__src">
        <rect x={SRC.x} y={SRC.y} width={SRC.w} height={SRC.h} rx="10" className="vis-sys" />
        <path className="vis-corner" d={`M${SRC.x - 6} ${SRC.y + 20} V${SRC.y - 6} H${SRC.x + 20} M${SRC.x + SRC.w + 6} ${SRC.y + SRC.h - 20} V${SRC.y + SRC.h + 6} H${SRC.x + SRC.w - 20}`} />
        <path className="vis-push__key" d={`M${SRC.x + 14} ${SRC.y + 18} V${SRC.y + 72}`} />
        {fromLines.map((ln, k) => (
          <text key={ln} x={SRC.x + 26} y={SRC.y + (fromLines.length > 1 ? 38 + k * 28 : 52)} className="vis-push__label">
            {ln}
          </text>
        ))}
        <path className="vis-push__rule" d={`M${SRC.x + 14} ${SRC.y + 92} H${SRC.x + SRC.w - 14}`} />
        {ROWS.map(([kw, vw], k) => {
          const y = SRC.y + 130 + k * 52;
          const x = SRC.x + 18;
          return (
            <g key={k}>
              <rect x={x} y={y - 5} width={kw} height="10" rx="3" className="vis-push__row-key" />
              {vw === 0 ? (
                <circle cx={x + kw + 20} cy={y} r="9" className="vis-push__swatch" />
              ) : (
                <rect x={x + kw + 10} y={y - 5} width={vw} height="10" rx="3" className={k % 2 ? 'vis-push__row-val vis-push__row-val--gold' : 'vis-push__row-val'} />
              )}
              <path className="vis-push__row-ok" d={`M${SRC.x + SRC.w - 30} ${y} l5 5 l9 -10`} />
            </g>
          );
        })}
      </g>

      {/* ================= CENTRE: the pipe and its switch */}
      <g className="vis-push__pipe">
        <rect x={PIPE_X0 - 2} y={PIPE_Y - 14} width={PIPE_X1 - PIPE_X0 + 4} height="28" className="vis-sys" />
        <path className="vis-push__flow" d={`M${PIPE_X0 + 4} ${PIPE_Y} H${PIPE_X1 - 6}`} />
        <rect x={SW_X - 52} y={PIPE_Y - (viaLines.length > 1 ? 106 : 80)} width="104" height={viaLines.length > 1 ? 70 : 44} rx="6" className="vis-sys" />
        {viaLines.map((ln, k) => (
          <text key={ln} x={SW_X} y={PIPE_Y - (viaLines.length > 1 ? 78 - k * 28 : 52)} textAnchor="middle" className="vis-push__label vis-push__label--gold">
            {ln}
          </text>
        ))}
        {/* the switch, flipped on */}
        <rect x={SW_X - 32} y={PIPE_Y - 17} width="64" height="34" rx="17" className="vis-push__track" />
        <rect x={SW_X - 32} y={PIPE_Y - 17} width="64" height="34" rx="17" className="vis-push__track-off" />
        <g className="vis-push__knob">
          <circle cx={SW_X + 15} cy={PIPE_Y} r="12" className="vis-paper vis-ink-stroke" />
        </g>
      </g>

      {/* ================= RIGHT: the same retailer listing page */}
      <g className="vis-push__to">
        <rect x={PG.x} y={PG.y - 44} width={toW} height="32" rx="5" className="vis-sys" />
        <text x={PG.x + 15} y={PG.y - 21} className="vis-push__label vis-push__label--sm">
          {to}
        </text>
      </g>
      <g transform={`translate(${PG.x} ${PG.y})`}>
        <ListingPage filter={filter} chip={<ChipOn filter={filter} />}>
          {Array.from({ length: COUNT }, (_, i) => {
            const { x, y } = cardPos(i);
            const k = MARKET.indexOf(i as (typeof MARKET)[number]);
            if (k < 0) {
              return (
                <g key={i} transform={`translate(${x} ${y})`}>
                  <ProductCard i={i} state="plain" />
                </g>
              );
            }
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                <GhostSlot />
                <LostStamp label={lost} />
                <g className="vis-push__back" style={cssVars({ '--d': `${BACK[k] ?? 0}ms` })}>
                  <ProductCard i={i} state="complete" tag={tag} />
                  <g className="vis-push__tick" style={cssVars({ '--d': `${TICK[k] ?? 0}ms` })}>
                    <TickBadge />
                  </g>
                </g>
              </g>
            );
          })}
        </ListingPage>
        <SalesIndicator dir="up" steps={TICK} arrowDelay={ARROW_AT} />
      </g>

      {/* caption */}
      <g transform={`translate(${PG.x + 245} 486) rotate(-1.5)`}>
        <g className="vis-push__caption">
          <rect x={-capW / 2 + 5} y="-20" width={capW} height="48" className="vis-ink-shadow" />
          <rect x={-capW / 2} y="-25" width={capW} height="48" className="vis-caption" />
          <text y="10" textAnchor="middle" className="vis-caption__txt vis-push__caption-txt">
            {caption}
          </text>
        </g>
      </g>
    </svg>
  );
}
