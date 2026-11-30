import { visualText } from "../../content";
import { cssVars, useVisualRun, type VisualProps } from "./SlideBuilder";
import "./visuals.css";
import "./Plan90.css";

/* viewBox 1040×500: a classic 30 / 60 / 90 timeline. One question per milestone. */
const W = 1040;
const H = 500;
const TRACK_Y = 196;
const X0 = 60;
const X1 = W - 60;
const COLS = [190, 520, 850] as const;

/** Timings (ms): the track draws, then each milestone lands in turn. */
const T = { track: 0, step: 380, stepGap: 420 } as const;

/** "Where I would start": three questions, due at day 30, 60 and 90. */
export function Plan90({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const { unit, steps } = visualText.plan90;

  return (
    <svg
      key={run}
      className={`vis vis-p90${on ? " is-on" : ""}`}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={steps
        .map(
          (s) =>
            `${unit} ${s.day}: ${s.question.join(" ")} ${s.detail.join(" ")}`,
        )
        .join(" ")}
    >
      <path className="vis-p90__track" d={`M${X0} ${TRACK_Y} H${X1}`} />
      <path
        className="vis-p90__track-on"
        d={`M${X0} ${TRACK_Y} H${COLS[2]}`}
        pathLength={1}
      />
      <path
        className="vis-p90__track-head"
        d={`M${X1 - 16} ${TRACK_Y - 12} L${X1 + 4} ${TRACK_Y} L${X1 - 16} ${TRACK_Y + 12}`}
      />

      {steps.map((s, i) => {
        const x = COLS[i] ?? COLS[0];
        return (
          <g
            key={s.day}
            className="vis-p90__step"
            style={cssVars({ "--d": `${T.step + i * T.stepGap}ms` })}
          >
            <text className="vis-p90__unit" x={x} y={52} textAnchor="middle">
              {unit}
            </text>
            <text className="vis-p90__day" x={x} y={150} textAnchor="middle">
              {s.day}
            </text>
            <circle className="vis-p90__node" cx={x} cy={TRACK_Y} r={15} />
            {s.question.map((line, k) => (
              <text
                key={line}
                className="vis-p90__q"
                x={x}
                y={268 + k * 44}
                textAnchor="middle"
              >
                {line}
              </text>
            ))}
            {s.detail.map((line, k) => (
              <text
                key={line}
                className="vis-p90__detail"
                x={x}
                y={376 + k * 32}
                textAnchor="middle"
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}
