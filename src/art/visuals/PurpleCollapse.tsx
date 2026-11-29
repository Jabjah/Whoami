import type { CSSProperties } from 'react';
import { visualText } from '../../content';
import { useArmed } from '../../hooks/useArmed';
import type { VisualProps } from './SlideBuilder';
import './visuals.css';

const CX = 200;
const CY = 120;

/** PLACEHOLDER: eighteen spellings of purple collapse into one colour family (chapter 2). */
export function PurpleCollapse({ active }: VisualProps) {
  const on = useArmed(active);
  const { spellings, family } = visualText.purpleCollapse;
  return (
    <svg className={`vis vis-purple${on ? ' is-on' : ''}`} viewBox="0 0 400 240" aria-hidden="true">
      {spellings.map((word, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 66 + col * 134 + (row % 2 ? 20 : -10);
        const y = 26 + row * 38;
        const style = {
          '--dx': `${CX - x}px`,
          '--dy': `${CY - y}px`,
          transitionDelay: `${i * 25}ms`,
        } as CSSProperties;
        return (
          <text key={i} className="vis-purple__word" x={x} y={y} textAnchor="middle" style={style}>
            {word}
          </text>
        );
      })}
      <g className="vis-purple__family">
        <circle className="vis-purple__swatch vis-purple__swatch--1" cx={CX - 26} cy={CY - 10} r="30" />
        <circle className="vis-purple__swatch vis-purple__swatch--2" cx={CX} cy={CY - 10} r="30" />
        <circle className="vis-purple__swatch vis-purple__swatch--3" cx={CX + 26} cy={CY - 10} r="30" />
        <text className="vis__label" x={CX} y={CY + 52} textAnchor="middle">
          {family}
        </text>
      </g>
    </svg>
  );
}
