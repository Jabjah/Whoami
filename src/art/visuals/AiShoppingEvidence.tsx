import { visualText } from '../../content';
import { useCountUp } from './MatchConfidence';
import { cssVars, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';
import './AiShoppingEvidence.css';

/* viewBox 1110×540: as wide as the panel's visual slot allows. Two small charts, side by side. */
const W = 1110;

/** LEFT: AI visits, an index on a true time axis. */
const L = { x: 22, x0: 80, x1: 420, yTop: 206, yBot: 440 } as const;
/** RIGHT (the hero): conversion vs. non-AI visits, a diverging bar per data point. */
const R = { x: 482, x0: 484, x1: 1086, top: 210, bottom: 414, box: { x: 458, y: 6, w: 644, h: 504 } } as const;

const TITLE_Y = 36;
const NOTE_Y = 64;
const CALLOUT_Y = 126;
const CALLOUT_LABEL_Y = 156;
const TICK_Y = 472;
const SOURCE_Y = 530;

/** Line timing (ms): the traffic line draws first, then the bars grow in time order. */
const LINE_AT = 200;
const LINE_MS = 1300;
const BAR_AT = 700;
const BAR_STEP = 150;

type YM = { year: number; month: number };
const monthIndex = (d: YM): number => d.year * 12 + (d.month - 1);

/** "+90%", "−49%" (a real minus sign). */
function signed(v: number, unit: string): string {
  if (v === 0) return `0${unit}`;
  return `${v > 0 ? '+' : '−'}${Math.abs(v)}${unit}`;
}

/** A label's last word on its own line: "Nov–Dec '25" → ["Nov–Dec", "'25"]. */
function twoLines(label: string): [string, string] {
  const i = label.lastIndexOf(' ');
  return i < 0 ? [label, ''] : [label.slice(0, i), label.slice(i + 1)];
}

interface Callout {
  value: number;
  decimals: number;
  prefix: string;
  suffix: string;
  label: string;
}

/** The big mono numeral that counts up, with its label underneath. */
function useCallout(c: Callout, on: boolean, delayMs: number, durMs: number): string {
  const scale = Math.pow(10, c.decimals);
  const shown = useCountUp(Math.round(c.value * scale), on, delayMs, durMs) / scale;
  return `${c.prefix}${shown.toFixed(c.decimals)}${c.suffix}`;
}

/** "My bet": AI visits grew 18.7x (the setup); AI visits now convert 90% better (the story). */
export function AiShoppingEvidence({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const { traffic, conversion, source } = visualText.aiShoppingEvidence;

  // ---------------------------------------------------------------- LEFT geometry
  const m0 = monthIndex(traffic.start);
  const span = monthIndex(traffic.end) - m0 || 1;
  const yMax = Math.max(...traffic.yTicks);
  const lx = (d: YM) => L.x0 + ((monthIndex(d) - m0) / span) * (L.x1 - L.x0);
  const ly = (v: number) => L.yBot - (v / yMax) * (L.yBot - L.yTop);
  const pts = traffic.points.map((p) => ({ ...p, x: lx(p), y: ly(p.value) }));
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const first = pts[0];
  const last = pts[pts.length - 1];
  const area = first && last ? `${line} L${last.x.toFixed(1)} ${L.yBot} L${first.x.toFixed(1)} ${L.yBot} Z` : '';

  // ---------------------------------------------------------------- RIGHT geometry
  const values = conversion.bars.map((b) => b.value);
  const vMax = Math.max(0, ...values);
  const vMin = Math.min(0, ...values);
  const perUnit = (R.bottom - R.top) / (vMax - vMin || 1);
  const zeroY = R.top + vMax * perUnit;
  const slot = (R.x1 - R.x0) / conversion.bars.length;
  const barW = Math.min(36, slot * 0.6);
  const lastBar = conversion.bars.length - 1;

  const trafficCallout = useCallout(traffic.callout, on, LINE_AT, LINE_MS);
  const convCallout = useCallout(conversion.callout, on, BAR_AT, BAR_STEP * lastBar + 500);

  const aria =
    `${traffic.title}: ${traffic.callout.prefix}${traffic.callout.value}${traffic.callout.suffix} ${traffic.callout.label}. ` +
    `${conversion.title}: ${conversion.bars.map((b) => `${b.label} ${signed(b.value, conversion.unit)}`).join(', ')}. ${source}`;

  return (
    <svg key={run} className={`vis vis-ai${on ? ' is-on' : ''}`} viewBox={`0 0 ${W} 540`} role="img" aria-label={aria}>
      {/* ================= LEFT: traffic, the setup */}
      <g className="vis-ai__traffic">
        <text x={L.x} y={TITLE_Y} className="vis-ai__title">
          {traffic.title}
        </text>
        <text x={L.x} y={NOTE_Y} className="vis-ai__note">
          {traffic.note}
        </text>
        <text x={L.x} y={CALLOUT_Y} className="vis-ai__num vis-ai__num--cyan">
          {trafficCallout}
        </text>
        <text x={L.x} y={CALLOUT_LABEL_Y} className="vis-ai__callout-label">
          {traffic.callout.label}
        </text>

        {traffic.yTicks.map((t) => (
          <g key={t}>
            <path className={t === 0 ? 'vis-ai__axis' : 'vis-ai__grid'} d={`M${L.x0} ${ly(t)} H${L.x1}`} />
            <text x={L.x0 - 10} y={ly(t) + 6} textAnchor="end" className="vis-ai__tick">
              {t === 0 ? '0' : `${t}${traffic.unit}`}
            </text>
          </g>
        ))}
        {traffic.xTicks.map((t, i) => {
          const x = lx(t);
          const anchor = i === 0 ? 'start' : i === traffic.xTicks.length - 1 ? 'end' : 'middle';
          return (
            <g key={t.label}>
              <path className="vis-ai__axis" d={`M${x} ${L.yBot} v8`} />
              <text x={x} y={TICK_Y} textAnchor={anchor} className="vis-ai__tick">
                {t.label}
              </text>
            </g>
          );
        })}

        <path className="vis-ai__area" d={area} />
        <path className="vis-ai__line" d={line} pathLength={1} />
        {pts.map((p, i) => (
          <circle
            key={`${p.year}-${p.month}`}
            cx={p.x}
            cy={p.y}
            r={i === pts.length - 1 ? 8 : 6.5}
            className={`vis-ai__dot${p.estimated ? ' vis-ai__dot--est' : ''}${i === pts.length - 1 ? ' vis-ai__dot--last' : ''}`}
            style={cssVars({ '--d': `${Math.round(LINE_AT + ((p.x - L.x0) / (L.x1 - L.x0)) * LINE_MS)}ms` })}
          />
        ))}

        {/* the baseline, under the line's first climb */}
        {first && (
          <text x={first.x + 14} y={L.yBot - 5} className="vis-ai__baseline">
            {traffic.baseline}
          </text>
        )}
        {/* the only legend: hollow = estimated */}
        <g className="vis-ai__legend">
          <circle cx={L.x0 + 14} cy={ly(17.5) - 6} r="6.5" className="vis-ai__dot vis-ai__dot--est vis-ai__dot--static" />
          <text x={L.x0 + 28} y={ly(17.5)} className="vis-ai__tick">
            {traffic.estimated}
          </text>
        </g>
      </g>

      {/* ================= RIGHT: conversion, the story */}
      <g className="vis-ai__conv">
        <rect x={R.box.x} y={R.box.y} width={R.box.w} height={R.box.h} rx="10" className="vis-ai__hero" />
        <path
          className="vis-ai__hero-corner"
          d={`M${R.box.x - 6} ${R.box.y + 22} V${R.box.y - 4} H${R.box.x + 22} M${R.box.x + R.box.w + 6} ${R.box.y + R.box.h - 22} V${R.box.y + R.box.h + 4} H${R.box.x + R.box.w - 22}`}
        />
        <text x={R.x} y={TITLE_Y} className="vis-ai__title">
          {conversion.title}
        </text>
        <text x={R.x} y={CALLOUT_Y} className="vis-ai__num vis-ai__num--gold">
          {convCallout}
        </text>
        <text x={R.x} y={CALLOUT_LABEL_Y} className="vis-ai__callout-label vis-ai__callout-label--gold">
          {conversion.callout.label}
        </text>

        {conversion.bars.map((b, i) => {
          const cx = R.x0 + slot * (i + 0.5);
          const h = Math.abs(b.value) * perUnit;
          const pos = b.value >= 0;
          const y = pos ? zeroY - h : zeroY;
          const d = BAR_AT + i * BAR_STEP;
          const [month, year] = twoLines(b.label);
          const tone = !pos ? 'neg' : i === lastBar ? 'top' : 'pos';
          return (
            <g key={b.label}>
              <rect
                x={cx - barW / 2}
                y={y}
                width={barW}
                height={Math.max(h, 1)}
                rx="3"
                className={`vis-ai__bar vis-ai__bar--${tone}`}
                style={cssVars({ '--d': `${d}ms` })}
              />
              <text
                x={cx}
                y={pos ? y - 10 : y + h + 24}
                textAnchor="middle"
                className={`vis-ai__val vis-ai__val--${tone}`}
                style={cssVars({ '--d': `${d + 280}ms` })}
              >
                {signed(b.value, conversion.unit)}
              </text>
              <text x={cx} y={TICK_Y} textAnchor="middle" className="vis-ai__month">
                {month}
              </text>
              <text x={cx} y={TICK_Y + 22} textAnchor="middle" className="vis-ai__month vis-ai__month--year">
                {year}
              </text>
            </g>
          );
        })}

        {/* the zero line: non-AI visits */}
        <path className="vis-ai__zero" d={`M${R.x0} ${zeroY} H${R.x1}`} />
        <text x={R.x0 + 2} y={zeroY - 12} className="vis-ai__zero-label">
          {conversion.zeroLabel}
        </text>
      </g>

      {/* ================= source */}
      <text x={W / 2} y={SOURCE_Y} textAnchor="middle" className="vis-ai__source">
        {source}
      </text>
    </svg>
  );
}
