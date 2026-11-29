import { visualText } from '../../content';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';

const STATION_X = [110, 300, 490, 690] as const;
const STATION_Y = 108;
const TAG_TILT = [-3, 2, -2, 3] as const;
const CHART_BARS = [38, 56, 30, 70, 46] as const;
const STACK = 8;

/** A tiny spreadsheet, centred on (0,0): green header row and a grid. */
function MiniSheet({ w, h, flat }: { w: number; h: number; flat?: boolean }) {
  const x = -w / 2;
  const y = -h / 2;
  const head = Math.max(8, h * 0.2);
  const cols = [1, 2, 3].map((k) => x + (w * k) / 4);
  const rows = [1, 2].map((k) => y + head + ((h - head) * k) / 3);
  return (
    <>
      {!flat && <rect x={x + 4} y={y + 4} width={w} height={h} className="vis-ink-shadow" />}
      <rect x={x} y={y} width={w} height={h} className="vis-paper" />
      <rect x={x} y={y} width={w} height={head} className="vis-slide__head" />
      <path
        className="vis-grind__grid"
        opacity={flat ? 0 : 1}
        d={`${cols.map((cx) => `M${cx} ${y} V${y + h}`).join(' ')} ${rows.map((ry) => `M${x} ${ry} H${x + w}`).join(' ')} M${x} ${y + head} H${x + w}`}
      />
      <rect x={x} y={y} width={w} height={h} className="vis-ink-stroke vis-ink-stroke--thin vis-nofill" />
    </>
  );
}

/** A plain arrow cursor with its tip at (0,0), sweating. */
function Cursor() {
  const drop = 'M0 -7 C3 -2 5 1 5 3 A5 5 0 0 1 -5 3 C-5 1 -3 -2 0 -7 Z';
  return (
    <>
      <path d="M2 3 L2 33 L10 26 L16 39 L22 36 L16 24 L27 24 Z" className="vis-ink-shadow" />
      <path d="M0 0 L0 30 L8 23 L14 36 L20 33 L14 21 L25 21 Z" className="vis-paper vis-ink-stroke vis-ink-stroke--thin" />
      <g className="vis-grind__sweat">
        <path transform="translate(-12 -2)" d={drop} className="vis-grind__drop" />
        <path transform="translate(-20 12) scale(0.75)" d={drop} className="vis-grind__drop" />
        <path transform="translate(30 4) scale(0.65)" d={drop} className="vis-grind__drop" />
      </g>
    </>
  );
}

/** Chapter 1, the problem: every insight was made by hand, in a loop that never ends. */
export function ManualGrind({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { steps, caption } = visualText.manualGrind;
  const days = Array.from({ length: 28 }, (_, i) => ({ c: i % 7, r: Math.floor(i / 7), i }));
  return (
    <svg
      key={run}
      className={`vis vis-grind${on ? ' is-on' : ''}`}
      viewBox="0 0 800 450"
      role="img"
      aria-label={`${steps.join(' → ')} ↻ ${caption}`}
    >
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" className="vis-dot" />
        </pattern>
      </defs>

      {/* warm backdrop band behind the assembly line */}
      <rect x="18" y="28" width="764" height="170" rx="22" className="vis-grind__band" />
      <rect x="18" y="28" width="764" height="170" rx="22" fill={`url(#${id}-dots)`} opacity="0.18" />

      {/* arrows between the steps */}
      <path className="vis-ink-line vis-ink-line--heavy" d="M190 108 H222 M212 97 L224 108 L212 119" />
      <path className="vis-ink-line vis-ink-line--heavy" d="M380 108 H416 M406 97 L418 108 L406 119" />
      <path className="vis-ink-line vis-ink-line--heavy" d="M560 108 H606 M596 97 L608 108 L596 119" />

      {/* 1. report builder window, exporting */}
      <g transform={`translate(${STATION_X[0]} ${STATION_Y})`}>
        <g className="vis-grind__station" style={cssVars({ '--d': '0ms' })}>
          <rect x="-65" y="-57" width="140" height="124" className="vis-ink-shadow" />
          <rect x="-70" y="-62" width="140" height="124" className="vis-paper" />
          <rect x="-70" y="-62" width="140" height="20" className="vis-grind__titlebar" />
          <circle cx="-58" cy="-52" r="3.5" fill="#ff7a59" />
          <circle cx="-47" cy="-52" r="3.5" fill="#ffcf4a" />
          <circle cx="-36" cy="-52" r="3.5" fill="#5ccf8f" />
          {[-32, -6].map((y) => (
            <g key={y}>
              <rect x="-58" y={y} width="116" height="18" rx="3" className="vis-grind__field" />
              <path className="vis-grind__scrib" d={`M-50 ${y + 9} h44`} />
              <path className="vis-ink-line vis-ink-line--thin" d={`M42 ${y + 6} L47 ${y + 11} L52 ${y + 6}`} />
            </g>
          ))}
          <rect x="-58" y="22" width="66" height="28" rx="4" className="vis-grind__btn" />
          <path className="vis-grind__btn-icon" d="M-25 27 V41 M-31 35 L-25 41 L-19 35 M-33 45 H-17" />
          <g transform="translate(40 36)">
            <MiniSheet w={34} h={30} />
          </g>
          <rect x="-70" y="-62" width="140" height="124" className="vis-ink-stroke vis-nofill" />
        </g>
      </g>

      {/* 2. the spreadsheet, cells selected for copying */}
      <g transform={`translate(${STATION_X[1]} ${STATION_Y})`}>
        <g className="vis-grind__station" style={cssVars({ '--d': '90ms' })}>
          <rect x="-63" y="-57" width="136" height="124" className="vis-ink-shadow" />
          <rect x="-68" y="-62" width="136" height="124" className="vis-paper" />
          <rect x="-68" y="-62" width="136" height="20" className="vis-slide__head" />
          <path className="vis-grind__grid" d="M-34 -62 V62 M0 -62 V62 M34 -62 V62 M-68 -42 H68 M-68 -21 H68 M-68 0 H68 M-68 21 H68 M-68 42 H68" />
          <path
            className="vis-grind__cellscrib"
            d="M-62 -31 h20 M-28 -31 h22 M6 -31 h18 M40 -31 h20 M-62 -10 h16 M-28 -10 h18 M6 -10 h22 M40 -10 h14 M-62 11 h22 M-28 11 h14 M6 11 h18 M40 11 h22 M-62 32 h18 M-28 32 h20 M6 32 h12 M40 32 h18 M-62 53 h14 M-28 53 h22 M6 53 h20 M40 53 h16"
          />
          <rect x="-34" y="-42" width="68" height="63" className="vis-grind__sel" />
          <rect x="-68" y="-62" width="136" height="124" className="vis-ink-stroke vis-nofill" />
        </g>
      </g>

      {/* 3. the clipboard, cells pasted */}
      <g transform={`translate(${STATION_X[2]} ${STATION_Y})`}>
        <g className="vis-grind__station" style={cssVars({ '--d': '180ms' })}>
          <rect x="-51" y="-53" width="112" height="124" rx="8" className="vis-ink-shadow" />
          <rect x="-56" y="-58" width="112" height="124" rx="8" className="vis-grind__board vis-ink-stroke" />
          <rect x="-44" y="-42" width="88" height="96" className="vis-paper vis-ink-stroke vis-ink-stroke--thin" />
          <rect x="-22" y="-66" width="44" height="18" rx="4" className="vis-grind__clip vis-ink-stroke" />
          <g className="vis-grind__pasted">
            <rect x="-34" y="-30" width="68" height="63" className="vis-grind__paste-block" />
            <path className="vis-grind__grid" d="M0 -30 V33 M-34 -9 H34 M-34 12 H34" />
            <path className="vis-grind__cellscrib" d="M-28 -19 h18 M6 -19 h20 M-28 2 h14 M6 2 h18 M-28 23 h20 M6 23 h12" />
          </g>
        </g>
      </g>

      {/* 4. the chart, finally */}
      <g transform={`translate(${STATION_X[3]} ${STATION_Y})`}>
        <g className="vis-grind__station" style={cssVars({ '--d': '270ms' })}>
          <rect x="-65" y="-57" width="140" height="124" className="vis-ink-shadow" />
          <rect x="-70" y="-62" width="140" height="124" className="vis-paper vis-ink-stroke" />
          <rect x="-56" y="-50" width="70" height="9" rx="2" className="vis-ink-fill" />
          <rect x="-56" y="-35" width="44" height="6" rx="2" className="vis-slide__sub" />
          <path className="vis-slide__axis" d="M-56 48 H58" />
          {CHART_BARS.map((h, i) => (
            <rect
              key={i}
              x={-50 + i * 21}
              y={46 - h}
              width="15"
              height={h}
              className={`vis-grind__bar${i === 3 ? ' vis-slide__bar--hi' : ''}`}
              style={cssVars({ '--d': `${1150 + i * 70}ms` })}
            />
          ))}
        </g>
      </g>

      {/* step names */}
      {steps.map((s, i) => {
        const w = s.length * 12.75 + 26;
        // the first label is the widest; keep it clear of the left edge
        const x = Math.max(STATION_X[i] ?? 0, w / 2 + 12);
        return (
          <g key={s} transform={`translate(${x} 200) rotate(${TAG_TILT[i] ?? 0})`}>
            <rect x={-w / 2 + 3} y="-16" width={w} height="36" className="vis-ink-shadow" />
            <rect x={-w / 2} y="-19" width={w} height="36" className="vis-caption" />
            <text y="9" textAnchor="middle" className="vis-caption__txt vis-grind__step-txt">
              {s}
            </text>
          </g>
        );
      })}

      {/* the loop back to the start: again, and again */}
      <path className="vis-grind__loop" d="M690 226 C690 266 662 274 620 274 H180 C140 274 110 266 110 240" />
      <path className="vis-grind__loop-head" d="M96 252 L110 234 L124 252" />
      <g transform="translate(400 274)">
        <circle r="21" className="vis-paper vis-ink-stroke" />
        <g className="vis-grind__again">
          <path className="vis-grind__again-arc" d="M-11 -6 A12 12 0 0 1 10 -7 M11 6 A12 12 0 0 1 -10 7" />
          <path className="vis-grind__again-head" d="M5 -12 L11 -6 L4 -2 M-5 12 L-11 6 L-4 2" />
        </g>
      </g>

      {/* the calendar: another month crossed off */}
      <g transform="translate(118 368)">
        <g className="vis-grind__cal">
          <rect x="-70" y="-56" width="150" height="128" className="vis-ink-shadow" />
          <rect x="-75" y="-61" width="150" height="128" className="vis-paper vis-ink-stroke" />
          <rect x="-75" y="-61" width="150" height="28" className="vis-grind__cal-band vis-ink-stroke" />
          {days.map((d) => {
            const cx = -57 + d.c * 19;
            const cy = -18 + d.r * 22;
            return (
              <g key={d.i}>
                <rect x={cx - 7} y={cy - 8} width="14" height="16" className="vis-grind__day" />
                <path
                  className="vis-grind__x"
                  style={cssVars({ '--d': `${250 + d.i * 45}ms` })}
                  d={`M${cx - 6} ${cy - 6} L${cx + 6} ${cy + 6} M${cx + 6} ${cy - 6} L${cx - 6} ${cy + 6}`}
                />
              </g>
            );
          })}
          {[0, 1].map((k) => (
            <g key={k} className="vis-grind__page" style={cssVars({ '--d': `${120 + k * 520}ms` })}>
              <rect x="-75" y="-61" width="150" height="128" className="vis-paper vis-ink-stroke" />
              <rect x="-75" y="-61" width="150" height="28" className="vis-grind__cal-band vis-ink-stroke" />
            </g>
          ))}
          <rect x="-44" y="-70" width="9" height="20" rx="3" className="vis-grind__ring" />
          <rect x="35" y="-70" width="9" height="20" rx="3" className="vis-grind__ring" />
        </g>
      </g>

      {/* the caption */}
      <g transform="translate(400 368) rotate(-2)">
        <g className="vis-grind__caption">
          <rect x={-caption.length * 7.6 - 22 + 4} y="-24" width={caption.length * 15.2 + 44} height="52" className="vis-ink-shadow" />
          <rect x={-caption.length * 7.6 - 22} y="-28" width={caption.length * 15.2 + 44} height="52" className="vis-caption" />
          <text y="9" textAnchor="middle" className="vis-caption__txt vis-grind__caption-txt">
            {caption}
          </text>
        </g>
      </g>

      {/* the pile of identical spreadsheets, one more every month */}
      <g transform="translate(684 412)">
        {Array.from({ length: STACK }, (_, i) => (
          <g key={i} transform={`translate(${i % 2 ? 5 : -5} ${-i * 13}) rotate(${i % 2 ? 2.5 : -2.5})`}>
            <g className="vis-grind__sheet" style={cssVars({ '--d': `${260 + i * 230}ms` })}>
              <MiniSheet w={116} h={58} flat={i > 0 && i < STACK - 1} />
            </g>
          </g>
        ))}
      </g>

      {/* the cursor, shuttling between copy and paste */}
      <g transform="translate(524 141) scale(1.3)">
        <g className="vis-grind__cursor">
          <Cursor />
        </g>
      </g>

      {/* an exported file flying from the report builder to the spreadsheet */}
      <g transform={`translate(${STATION_X[1]} ${STATION_Y})`}>
        <g className="vis-grind__flying">
          <MiniSheet w={34} h={30} />
        </g>
      </g>
    </svg>
  );
}
