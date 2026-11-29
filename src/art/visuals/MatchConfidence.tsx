import { visualText } from '../../content';
import { useArmed } from '../../hooks/useArmed';
import type { VisualProps } from './SlideBuilder';
import './visuals.css';

function ProductCard({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 40)`}>
      <rect className="vis__paper" width="110" height="140" rx="8" />
      <rect className="vis__accent" x="14" y="14" width="82" height="62" rx="4" />
      <path className="vis__ink-line" d="M14 96 H96 M14 112 H80 M14 128 H60" />
    </g>
  );
}

/** PLACEHOLDER: a product match with a confidence score. Visual hint only (chapter 2). */
export function MatchConfidence({ active }: VisualProps) {
  const on = useArmed(active);
  return (
    <svg className={`vis vis-match${on ? ' is-on' : ''}`} viewBox="0 0 400 240" aria-hidden="true">
      <ProductCard x={20} />
      <ProductCard x={270} />
      <path className="vis-match__link" d="M134 110 H266" pathLength={1} />
      <g className="vis-match__chip">
        <rect x="132" y="128" width="136" height="40" rx="20" />
        <text className="vis__label vis__label--small vis-match__score" x="200" y="155" textAnchor="middle">
          {visualText.matchConfidence.score}
        </text>
      </g>
    </svg>
  );
}
