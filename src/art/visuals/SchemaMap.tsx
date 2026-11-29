import { visualText } from '../../content';
import { SHOE_DETAIL, SHOE_SOLE, SHOE_UPPER } from './shapes';
import { cssVars, useSvgId, useVisualRun, type VisualProps } from './SlideBuilder';
import './visuals.css';

/** Row centres: the System card's fields (left) and the retailer's inputs (right). */
const LEFT_Y = [190, 268, 346] as const;
const RIGHT_Y = [206, 284, 362] as const;
const LEFT_CHIP_X = 254;
const RIGHT_CHIP_X = 542;
const PORT_L = 306;
const PORT_R = 520;

/** The value itself, drawn rather than written: a colour swatch, a fabric weave, a fit gauge. */
function ValueChip({ kind, id }: { kind: number; id: string }) {
  if (kind === 0) {
    return <rect x="-17" y="-17" width="34" height="34" rx="6" fill={`url(#${id}-purple)`} className="vis-schema__chip" />;
  }
  if (kind === 1) {
    return (
      <>
        <rect x="-17" y="-17" width="34" height="34" rx="6" className="vis-schema__chip vis-schema__chip--fabric" />
        <rect x="-17" y="-17" width="34" height="34" rx="6" fill={`url(#${id}-weave)`} />
        <rect x="-17" y="-17" width="34" height="34" rx="6" className="vis-schema__chip vis-nofill" />
      </>
    );
  }
  return (
    <>
      <rect x="-17" y="-17" width="34" height="34" rx="6" className="vis-schema__chip vis-schema__chip--fit" />
      <path className="vis-schema__fit" d="M-10 -9 V9 M10 -9 V9 M-6 0 H6 M-3 -3 L-6 0 L-3 3 M3 -3 L6 0 L3 3" />
    </>
  );
}

/** Chapter 2, the insight: our clean catalog fields, translated into the retailer's own shape. */
export function SchemaMap({ active }: VisualProps) {
  const { on, run } = useVisualRun(active);
  const id = useSvgId();
  const { from, to, fields } = visualText.schemaMap;
  return (
    <svg
      key={run}
      className={`vis vis-schema${on ? ' is-on' : ''}`}
      viewBox="0 0 800 450"
      role="img"
      aria-label={`${from} → ${to}: ${fields.map(([a, b]) => `${a} → ${b}`).join(', ')}`}
    >
      <defs>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" className="vis-dot" />
        </pattern>
        <pattern id={`${id}-weave`} width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 6 L6 0 M-1 1 L1 -1 M5 7 L7 5" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.4" />
          <path d="M0 0 L6 6" stroke="#0b1530" strokeOpacity="0.35" strokeWidth="1.2" />
        </pattern>
        <linearGradient id={`${id}-purple`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9a3ff" />
          <stop offset="0.5" stopColor="#8b4fe0" />
          <stop offset="1" stopColor="#5b2a9e" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* direction of travel */}
      <path className="vis-schema__chev" d="M368 70 L382 84 L368 98 M394 70 L408 84 L394 98 M420 70 L434 84 L420 98" />

      {/* LEFT: our catalog (System) */}
      <g className="vis-schema__left">
        <rect x="30" y="56" width="276" height="338" rx="10" className="vis-sys" filter={`url(#${id}-glow)`} />
        <path className="vis-corner" d="M24 76 V50 H50 M312 374 V400 H286" />
        <path className="vis-schema__diamond" d="M56 92 L64 100 L56 108 L48 100 Z" />
        <text x="74" y="108" className="vis-schema__title">
          {from}
        </text>
        <path className="vis-schema__rule" d="M48 130 H288" />
        {fields.map(([name], i) => {
          const y = LEFT_Y[i] ?? 0;
          return (
            <g key={name}>
              <rect x="48" y={y - 27} width="240" height="54" rx="6" className="vis-schema__row" />
              <text x="62" y={y + 6} className="vis-schema__field">
                {name}
              </text>
              <g transform={`translate(${LEFT_CHIP_X} ${y})`}>
                <ValueChip kind={i} id={id} />
              </g>
            </g>
          );
        })}
      </g>

      {/* RIGHT: the retailer's product form (ink) */}
      <g className="vis-schema__right">
        <path className="vis-ink-shadow" d="M508 56 L780 50 L782 408 L512 404 Z" />
        <path className="vis-paper vis-ink-stroke vis-ink-stroke--heavy" d="M500 48 L772 42 L776 400 L504 396 Z" />
        <path className="vis-schema__header vis-ink-stroke" d="M500 48 L772 42 L773 96 L501 100 Z" />
        <path d="M500 48 L772 42 L773 96 L501 100 Z" fill={`url(#${id}-dots)`} opacity="0.25" />
        <text x="518" y="84" className="vis-schema__rtitle">
          {to}
        </text>
        {/* their product, waiting for its attributes */}
        <rect x="518" y="110" width="72" height="50" className="vis-schema__photo vis-ink-stroke vis-ink-stroke--thin" />
        <g transform="translate(554 136) scale(0.44) translate(-70 -46)">
          <path d={SHOE_UPPER} className="vis-schema__shoe vis-ink-stroke" />
          <path d={SHOE_SOLE} className="vis-paper vis-ink-stroke" />
          <path d={SHOE_DETAIL} className="vis-ink-line" />
        </g>
        <path className="vis-schema__scrib" d="M604 124 h120 M604 146 h76" />
        {fields.map(([, label], i) => {
          const y = RIGHT_Y[i] ?? 0;
          return (
            <g key={label}>
              <text x="520" y={y - 24} className="vis-schema__label">
                {label}
              </text>
              <rect x="520" y={y - 17} width="190" height="34" rx="3" className="vis-paper vis-ink-stroke" />
              <rect x="526" y={y - 11} width="178" height="22" rx="2" className="vis-schema__empty" style={cssVars({ '--d': `${760 + i * 220 + 560}ms` })} />
            </g>
          );
        })}
      </g>

      {/* the mappings, field to field */}
      {fields.map(([name], i) => {
        const ly = LEFT_Y[i] ?? 0;
        const ry = RIGHT_Y[i] ?? 0;
        const d = `M${PORT_L} ${ly} C${PORT_L + 104} ${ly} ${PORT_R - 100} ${ry} ${PORT_R} ${ry}`;
        const t = 420 + i * 200;
        return (
          <g key={name}>
            <path d={d} pathLength={1} className="vis-schema__wire" filter={`url(#${id}-glow)`} style={cssVars({ '--d': `${t}ms` })} />
            <path d={d} pathLength={1} className="vis-schema__flow" style={cssVars({ '--d': `${t + 300}ms` })} />
            <circle cx={PORT_L} cy={ly} r="6" className="vis-schema__port" />
            <circle cx={PORT_R} cy={ry} r="5" className="vis-schema__port vis-schema__port--ink" />
          </g>
        );
      })}

      {/* values arrive and fill the empty slots */}
      {fields.map(([name], i) => {
        const ly = LEFT_Y[i] ?? 0;
        const ry = RIGHT_Y[i] ?? 0;
        const t = 760 + i * 220;
        return (
          <g key={name}>
            <path
              className="vis-schema__value-line"
              d={`M568 ${ry} h${[96, 70, 52][i] ?? 60}`}
              style={cssVars({ '--d': `${t + 600}ms` })}
            />
            <g transform={`translate(${RIGHT_CHIP_X} ${ry})`}>
              <g
                className="vis-schema__traveller"
                style={cssVars({ '--dx': `${LEFT_CHIP_X - RIGHT_CHIP_X}px`, '--dy': `${ly - ry}px`, '--d': `${t}ms` })}
              >
                <g transform="scale(0.82)">
                  <ValueChip kind={i} id={id} />
                </g>
              </g>
            </g>
            <g transform={`translate(742 ${ry})`}>
              <g className="vis-schema__check" style={cssVars({ '--d': `${t + 650}ms` })}>
                <circle r="15" className="vis-schema__check-bg vis-ink-stroke" />
                <path className="vis-schema__tick" d="M-7 0 L-2 5 L7 -5" />
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
