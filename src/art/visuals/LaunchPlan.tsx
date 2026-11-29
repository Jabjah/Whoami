import { visualText } from '../../content';
import { polar, splitTwoLines } from './shapes';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './LaunchPlan.css';

/* The board: a label column, then the plan from X0 to X1, then the launch flag. */
const X0 = 190;
const X1 = 712;
const LANE_TOP = 48;
const LANE_H = 78;
const START_MS = 400;
const SWEEP_MS = 5200;
const laneY = (i: number) => LANE_TOP + i * LANE_H + LANE_H / 2;
/** The moment the "today" marker reaches x. */
const tAt = (x: number) => Math.round(START_MS + ((x - X0) / (X1 - X0)) * SWEEP_MS);
/** How long the marker takes to cross w. */
const tFor = (w: number) => Math.round((w / (X1 - X0)) * SWEEP_MS);

const ROUNDS = [
  [190, 324],
  [352, 486],
  [514, 648],
] as const;
const GATES = [337, 499, 661] as const;
const INTEGRATIONS = [
  { x0: 206, x1: 346, into: 404 },
  { x0: 380, x1: 520, into: 566 },
] as const;
/** Daily calls: five a week, ten weeks. */
const WEEK = (X1 - X0) / 10;
const CALLS = Array.from({ length: 50 }, (_, i) => X0 + 4 + Math.floor(i / 5) * WEEK + (i % 5) * 8);

/** A spiky star centred on (cx, cy). */
function burstAt(cx: number, cy: number, r: number, r2: number, n: number): string {
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const [px, py] = polar(cx, cy, i % 2 ? r2 : r, (i * 180) / n - 90);
    return `${px.toFixed(1)} ${py.toFixed(1)}`;
  });
  return `M${pts.join(' L')} Z`;
}

function Check() {
  return (
    <g>
      <circle r="13" className="vis-plan__check-bg vis-ink-stroke" />
      <path className="vis-plan__check-tick" d="M-6 0 L-2 5 L6 -5" />
    </g>
  );
}

/** A round team badge with a person glyph, pinned at the top. */
function TeamToken({ tone }: { tone: 'eng' | 'acct' | 'sup' }) {
  return (
    <g>
      <circle r="18" className={`vis-plan__token vis-plan__token--${tone} vis-ink-stroke`} />
      <circle cy="-5" r="6" className="vis-paper" />
      <path className="vis-paper" d="M-10 11 C-8 2 8 2 10 11 Z" />
      <circle cy="-20" r="5" className="vis-plan__pin vis-ink-stroke vis-ink-stroke--thin" />
    </g>
  );
}

/** Vantage chapter: the go-to-market as a war-room plan. Many moving parts, all under control. */
export function LaunchPlan({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { rows, rounds, integrations, teams } = visualText.launchPlan;
  const y = rows.map((_, i) => laneY(i));
  const [yRounds = 0, yTests = 0, yCalls = 0, yInt = 0, yTeams = 0] = y;
  const flagMs = START_MS + SWEEP_MS;
  return (
    <svg
      key={run}
      className={`vis vis-plan${on ? ' is-on' : ''}`}
      viewBox="0 0 800 450"
      role="img"
      aria-label={`${rows.join(' · ')}: ${rounds.join(', ')}; ${integrations.join(', ')}; ${teams.join(', ')}`}
    >
      <defs>
        <pattern id={`${id}-hatch`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0 V8" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="3" />
        </pattern>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* the board on the wall */}
      <rect x="18" y="20" width="776" height="426" rx="6" className="vis-ink-shadow" />
      <rect x="12" y="14" width="776" height="426" rx="6" className="vis-plan__board vis-ink-stroke vis-ink-stroke--heavy" />
      {rows.map((_, i) =>
        i % 2 === 1 ? (
          <rect key={i} x="14" y={LANE_TOP + i * LANE_H} width="772" height={LANE_H} className="vis-plan__lane-tint" />
        ) : null,
      )}
      {/* week grid and ruler */}
      <path
        className="vis-plan__grid"
        d={Array.from({ length: 11 }, (_, k) => `M${X0 + k * WEEK} ${LANE_TOP} V438`).join(' ')}
      />
      <path
        className="vis-ink-line vis-ink-line--thin"
        d={Array.from({ length: 11 }, (_, k) => `M${X0 + k * WEEK} ${LANE_TOP - 12} V${LANE_TOP}`).join(' ')}
      />
      <path
        className="vis-ink-line"
        d={`M14 ${LANE_TOP} H786 ${rows
          .slice(1)
          .map((_, i) => `M14 ${LANE_TOP + (i + 1) * LANE_H} H786`)
          .join(' ')} M178 16 V438`}
        strokeWidth="2"
      />

      {/* lane labels */}
      {rows.map((r, i) => {
        const lines = r.length > 10 ? splitTwoLines(r) : [r];
        return lines.map((l, k) => (
          <text
            key={`${i}-${k}`}
            x="28"
            y={(y[i] ?? 0) + 8 + (lines.length === 2 ? (k === 0 ? -12 : 12) : 0)}
            className="vis-plan__row"
          >
            {l}
          </text>
        ));
      })}

      {/* 1. migration rounds, each closed with a check */}
      {ROUNDS.map(([x0, x1], i) => (
        <g key={i}>
          <g className="vis-plan__fill" style={cssVars({ '--d': `${tAt(x0)}ms`, '--dur': `${tFor(x1 - x0)}ms` })}>
            <rect x={x0} y={yRounds - 21} width={x1 - x0} height="42" rx="5" className="vis-plan__round vis-ink-stroke" />
          </g>
          <text
            x={(x0 + x1) / 2 - 8}
            y={yRounds + 8}
            textAnchor="middle"
            className="vis-plan__block-txt vis-plan__appear"
            style={cssVars({ '--d': `${tAt((x0 + x1) / 2)}ms` })}
          >
            {rounds[i]}
          </text>
          <g transform={`translate(${x1} ${yRounds - 18})`}>
            <g className="vis-plan__pop" style={cssVars({ '--d': `${tAt(x1)}ms` })}>
              <Check />
            </g>
          </g>
        </g>
      ))}

      {/* 2. a test gate after every round, and the hand-off into the next */}
      {GATES.map((gx, i) => {
        const roundEnd = ROUNDS[i]?.[1] ?? gx;
        const next = ROUNDS[i + 1]?.[0];
        return (
          <g key={gx}>
            <g className="vis-plan__fill" style={cssVars({ '--d': `${tAt(roundEnd - 70)}ms`, '--dur': `${tFor(70)}ms` })}>
              <rect x={roundEnd - 70} y={yTests - 11} width="70" height="22" rx="4" className="vis-plan__test vis-ink-stroke vis-ink-stroke--thin" />
              <rect x={roundEnd - 70} y={yTests - 11} width="70" height="22" rx="4" fill={`url(#${id}-hatch)`} />
            </g>
            <g transform={`translate(${gx} ${yTests})`}>
              <g className="vis-plan__pop" style={cssVars({ '--d': `${tAt(gx)}ms` })}>
                <path d="M0 -19 L19 0 L0 19 L-19 0 Z" className="vis-plan__gate vis-ink-stroke" />
                <path className="vis-plan__gate-tick" d="M-7 0 L-2 5 L7 -5" />
              </g>
            </g>
            {next !== undefined && (
              <path
                className="vis-plan__dep vis-plan__appear"
                style={cssVars({ '--d': `${tAt(gx) + 120}ms` })}
                d={`M${gx + 12} ${yTests - 12} C${gx + 18} ${yTests - 34} ${next + 4} ${yRounds + 44} ${next + 10} ${yRounds + 24}`}
              />
            )}
          </g>
        );
      })}

      {/* 3. a call with the retailer every working day */}
      <path className="vis-plan__call-guide" d={`M${X0} ${yCalls} H${X1}`} />
      {CALLS.map((cx, i) => (
        <rect
          key={i}
          x={cx - 2.5}
          y={yCalls - 13}
          width="5"
          height="26"
          rx="2.5"
          className="vis-plan__call vis-plan__appear"
          style={cssVars({ '--d': `${tAt(cx)}ms` })}
        />
      ))}

      {/* 4. external integrations, merging into the main plan */}
      {INTEGRATIONS.map(({ x0, x1, into }, i) => (
        <g key={i}>
          <path
            className="vis-plan__merge vis-plan__appear"
            style={cssVars({ '--d': `${tAt(x1)}ms` })}
            d={`M${x1} ${yInt} C${x1 + 40} ${yInt} ${into} ${yInt - 60} ${into} ${yRounds + 30}`}
          />
          <path
            className="vis-plan__merge-head vis-plan__appear"
            style={cssVars({ '--d': `${tAt(x1)}ms` })}
            d={`M${into - 9} ${yRounds + 38} L${into} ${yRounds + 24} L${into + 9} ${yRounds + 38} Z`}
          />
          <g className="vis-plan__fill" style={cssVars({ '--d': `${tAt(x0)}ms`, '--dur': `${tFor(x1 - x0)}ms` })}>
            <rect x={x0} y={yInt - 20} width={x1 - x0} height="40" rx="20" className="vis-plan__integ vis-ink-stroke" />
          </g>
          <text
            x={(x0 + x1) / 2}
            y={yInt + 8}
            textAnchor="middle"
            className="vis-plan__block-txt vis-plan__appear"
            style={cssVars({ '--d': `${tAt((x0 + x1) / 2)}ms` })}
          >
            {integrations[i]}
          </text>
        </g>
      ))}

      {/* 5. the teams, pinned along the plan */}
      {[
        { xs: [206, 232, 258], tone: 'eng' as const, label: teams[0], lx: 282 },
        { xs: [452], tone: 'acct' as const, label: teams[1], lx: 476 },
        { xs: [592], tone: 'sup' as const, label: teams[2], lx: 616 },
      ].map(({ xs, tone, label, lx }) => (
        <g key={tone}>
          {xs.map((tx) => (
            <g key={tx} transform={`translate(${tx} ${yTeams + 4})`}>
              <g className="vis-plan__pop" style={cssVars({ '--d': `${tAt(tx)}ms` })}>
                <TeamToken tone={tone} />
              </g>
            </g>
          ))}
          <text
            x={lx}
            y={yTeams + 11}
            className="vis-plan__team vis-plan__appear"
            style={cssVars({ '--d': `${tAt(lx)}ms` })}
          >
            {label}
          </text>
        </g>
      ))}

      {/* the launch flag at the end of the plan */}
      <g className="vis-plan__flag-wrap">
        <g className="vis-plan__flag" style={cssVars({ '--d': `${flagMs}ms` })}>
          <path className="vis-plan__burst" filter={`url(#${id}-glow)`} d={burstAt(756, 76, 34, 21, 12)} />
          <path className="vis-ink-line vis-ink-line--heavy" d="M736 54 V124" />
          <path className="vis-plan__flag-cloth" d="M738 56 C750 50 762 62 778 56 V92 C762 98 750 86 738 92 Z" />
          <path className="vis-plan__flag-check" d="M738 56 H758 V74 H738 Z M758 74 H778 V92 H758 Z" />
          <path className="vis-ink-stroke vis-nofill" d="M738 56 C750 50 762 62 778 56 V92 C762 98 750 86 738 92 Z" />
        </g>
      </g>

      {/* the "today" marker sweeps the plan */}
      <g className="vis-plan__today">
        <path className="vis-plan__today-ink" d={`M${X1} 30 V436`} />
        <path className="vis-plan__today-line" d={`M${X1} 30 V436`} />
        <path className="vis-plan__today-head vis-ink-stroke" d={`M${X1 - 11} 22 H${X1 + 11} L${X1} 38 Z`} />
      </g>
    </svg>
  );
}
