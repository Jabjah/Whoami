import { visualText } from '../../content';
import { useArmed } from '../../hooks/useArmed';
import './visuals.css';

export interface VisualProps {
  active: boolean;
}

/** PLACEHOLDER: two CSVs fold into one finished slide (chapter 1). */
export function SlideBuilder({ active }: VisualProps) {
  const on = useArmed(active);
  const { inputs, output } = visualText.slideBuilder;
  return (
    <svg className={`vis vis-slide${on ? ' is-on' : ''}`} viewBox="0 0 400 240" aria-hidden="true">
      {inputs.map((label, i) => (
        <g key={i} className="vis-slide__csv" style={{ transitionDelay: `${i * 80}ms` }}>
          <g transform={`translate(20 ${30 + i * 100})`}>
            <rect className="vis__paper" width="90" height="80" rx="6" />
            <path className="vis__ink-line" d="M12 26 H78 M12 40 H78 M12 54 H78 M34 14 V70 M56 14 V70" />
            <text className="vis__label vis__label--small" x="45" y="100" textAnchor="middle">
              {label}
            </text>
          </g>
        </g>
      ))}
      <path className="vis__arrow" d="M130 120 H200 M188 108 L200 120 L188 132" />
      <g className="vis-slide__out">
        <rect className="vis__paper" x="220" y="50" width="160" height="110" rx="8" />
        <rect className="vis__accent" x="236" y="64" width="80" height="10" rx="3" />
        <rect className="vis__accent vis-slide__bar" x="240" y="120" width="18" height="28" />
        <rect className="vis__accent vis-slide__bar" x="268" y="104" width="18" height="44" />
        <rect className="vis__accent vis-slide__bar" x="296" y="90" width="18" height="58" />
        <rect className="vis__accent vis-slide__bar" x="324" y="110" width="18" height="38" />
        <text className="vis__label" x="300" y="194" textAnchor="middle">
          {output}
        </text>
      </g>
    </svg>
  );
}
