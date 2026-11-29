import { visualText } from '../../content';
import { CHIP, ChipOn, GhostSlot, LIST, LISTING_W, ListingPage, LostStamp, MARKET, ProductCard, SalesIndicator, cardPos, chipWidth } from './RetailerListing';
import { cssVars, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './FilterVanish.css';

const SCALE = 1.2;
const GX = (950 - LISTING_W * SCALE) / 2;
const GY = 4;
const COUNT = LIST.cols * 2;
/** When each marketplace card starts to drop (ms), in MARKET order. */
const DROP = MARKET.map((_, k) => 700 + k * 230);
/** The stamp lands (and the sales line steps down) a beat after each drop. */
const HIT = DROP.map((d) => d + 400);
const ARROW_AT = (HIT[HIT.length - 1] ?? 0) + 300;

/** Chapter 2, the problem: a colour filter switches on, the marketplace products drop out, and each gap is a lost sale. */
export function FilterVanish({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const { filter, tag, lost, caption } = visualText.filterVanish;
  const chipW = chipWidth(filter);
  const capW = Math.round(caption.length * 13.6 + 48);
  return (
    <svg
      key={run}
      className={`vis vis-vanish${on ? ' is-on' : ''}`}
      viewBox="0 0 950 520"
      role="img"
      aria-label={`${filter}: ${caption} ${lost}.`}
    >
      <g transform={`translate(${GX} ${GY}) scale(${SCALE})`}>
        <ListingPage
          filter={filter}
          chip={
            <>
              <g className="vis-vanish__chip-was">
                <rect x={CHIP.x} y={CHIP.y} width={chipW} height={CHIP.h} rx={CHIP.h / 2} className="vis-vanish__chip-off vis-vanish__chip-off--main" />
                <circle cx={CHIP.x + 19} cy={CHIP.y + CHIP.h / 2} r="9" className="vis-vanish__box-off" />
                <text x={CHIP.x + 36} y={CHIP.y + 25} className="vis-vanish__chip-txt vis-vanish__chip-txt--off">
                  {filter}
                </text>
              </g>
              <g className="vis-vanish__chip-on">
                <ChipOn filter={filter} />
              </g>
              <circle cx={CHIP.x + chipW - 20} cy={CHIP.y + CHIP.h / 2} r="20" className="vis-vanish__ripple" />
            </>
          }
        >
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
            const drop = DROP[k] ?? 0;
            const hit = HIT[k] ?? 0;
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                <g className="vis-vanish__slot" style={cssVars({ '--d': `${drop + 300}ms` })}>
                  <GhostSlot />
                </g>
                <LostStamp label={lost} className="vis-vanish__stamp" d={hit} />
                <g className="vis-vanish__drop" style={cssVars({ '--d': `${drop}ms` })}>
                  <ProductCard i={i} state="missing" tag={tag} />
                </g>
              </g>
            );
          })}
        </ListingPage>

        <SalesIndicator dir="down" steps={HIT} arrowDelay={ARROW_AT} />

        {/* the cursor that flips the filter on */}
        <g transform={`translate(${CHIP.x + chipW - 20} ${CHIP.y + CHIP.h / 2})`}>
          <g className="vis-vanish__cursor">
            <path d="M2 3 L2 33 L10 26 L16 39 L22 36 L16 24 L27 24 Z" className="vis-ink-shadow" />
            <path d="M0 0 L0 30 L8 23 L14 36 L20 33 L14 21 L25 21 Z" className="vis-paper vis-ink-stroke vis-ink-stroke--thin" />
          </g>
        </g>
      </g>

      {/* caption */}
      <g transform="translate(475 490) rotate(-1.5)">
        <g className="vis-vanish__caption">
          <rect x={-capW / 2 + 5} y="-20" width={capW} height="48" className="vis-ink-shadow" />
          <rect x={-capW / 2} y="-25" width={capW} height="48" className="vis-caption" />
          <text y="10" textAnchor="middle" className="vis-caption__txt vis-vanish__caption-txt">
            {caption}
          </text>
        </g>
      </g>
    </svg>
  );
}
