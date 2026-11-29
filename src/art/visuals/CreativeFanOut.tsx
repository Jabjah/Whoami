import type { CSSProperties } from 'react';
import { visualText } from '../../content';
import { useArmed } from '../../hooks/useArmed';
import type { VisualProps } from './SlideBuilder';
import './visuals.css';

/** Target frames, roughly matching the four ratios in content (1:1, 4:5, 9:16, 16:9). */
const FRAMES = [
  { x: 170, y: 20, w: 70, h: 70 },
  { x: 260, y: 14, w: 64, h: 80 },
  { x: 344, y: 10, w: 48, h: 86 },
  { x: 190, y: 130, w: 180, h: 101 },
];
const SOURCE = { x: 20, y: 70, w: 100, h: 100 };

/** PLACEHOLDER: one catalog image fans out into several aspect ratios (chapter 3, beat 3). */
export function CreativeFanOut({ active }: VisualProps) {
  const on = useArmed(active);
  const { ratios } = visualText.creativeFanOut;
  return (
    <svg className={`vis vis-fan${on ? ' is-on' : ''}`} viewBox="0 0 400 240" aria-hidden="true">
      {FRAMES.map((f, i) => {
        const style = {
          '--dx': `${SOURCE.x - f.x}px`,
          '--dy': `${SOURCE.y - f.y}px`,
          transitionDelay: `${i * 90}ms`,
        } as CSSProperties;
        return (
          <g key={i} className="vis-fan__frame" style={style}>
            <rect className="vis__paper" x={f.x} y={f.y} width={f.w} height={f.h} rx="4" />
            <circle className="vis__accent" cx={f.x + f.w / 2} cy={f.y + f.h / 2} r={Math.min(f.w, f.h) / 4} />
            <text
              className="vis__label vis__label--small vis-fan__ratio"
              x={f.x + f.w / 2}
              y={f.y + f.h - 6}
              textAnchor="middle"
            >
              {ratios[i]}
            </text>
          </g>
        );
      })}
      <g className="vis-fan__source">
        <rect className="vis__paper" x={SOURCE.x} y={SOURCE.y} width={SOURCE.w} height={SOURCE.h} rx="6" />
        <rect className="vis__accent" x={SOURCE.x + 25} y={SOURCE.y + 20} width="50" height="60" rx="6" />
      </g>
    </svg>
  );
}
