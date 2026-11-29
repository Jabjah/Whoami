import type { CSSProperties } from 'react';
import { visualText } from '../../content';
import { useArmed } from '../../hooks/useArmed';
import type { VisualProps } from './SlideBuilder';
import './visuals.css';

/** PLACEHOLDER: analyst agents propose, validator checks, judge ranks (chapter 3, beat 2). */
export function InsightPipeline({ active }: VisualProps) {
  const on = useArmed(active);
  const { stages, verbs } = visualText.insightPipeline;
  const xs = [60, 200, 340];
  return (
    <svg className={`vis vis-pipeline${on ? ' is-on' : ''}`} viewBox="0 0 400 240" aria-hidden="true">
      <path className="vis__arrow" d="M110 100 H150 M140 90 L150 100 L140 110" />
      <path className="vis__arrow" d="M250 100 H290 M280 90 L290 100 L280 110" />
      {xs.map((x, i) => {
        const style = { transitionDelay: `${i * 220}ms` } as CSSProperties;
        return (
          <g key={i} className="vis-pipeline__stage" style={style}>
            <circle className="vis-pipeline__node" cx={x} cy="100" r="44" />
            {i === 0 && (
              <g className="vis-pipeline__glyph">
                <circle cx={x - 18} cy="100" r="8" />
                <circle cx={x} cy="88" r="8" />
                <circle cx={x + 18} cy="100" r="8" />
              </g>
            )}
            {i === 1 && <path className="vis-pipeline__mark" d={`M${x - 18} 100 L${x - 4} 114 L${x + 20} 86`} />}
            {i === 2 && (
              <g className="vis-pipeline__glyph">
                <rect x={x - 22} y="104" width="12" height="14" />
                <rect x={x - 6} y="82" width="12" height="36" />
                <rect x={x + 10} y="94" width="12" height="24" />
              </g>
            )}
            <text className="vis__label vis__label--small" x={x} y="176" textAnchor="middle">
              {stages[i]}
            </text>
            <text className="vis__label vis__label--small vis__label--dim" x={x} y="204" textAnchor="middle">
              {verbs[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
