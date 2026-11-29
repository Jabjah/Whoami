import type { CSSProperties } from 'react';
import { visualText } from '../../content';
import { useArmed } from '../../hooks/useArmed';
import type { VisualProps } from './SlideBuilder';
import './visuals.css';

const DOTS = Array.from({ length: 12 }, (_, i) => ({ col: i % 3, row: Math.floor(i / 3) }));

/** PLACEHOLDER: campaigns move off the incumbent platform (chapter 3, beat 1). */
export function MigrationFlow({ active }: VisualProps) {
  const on = useArmed(active);
  const { from, to } = visualText.migrationFlow;
  return (
    <svg className={`vis vis-migrate${on ? ' is-on' : ''}`} viewBox="0 0 400 240" aria-hidden="true">
      <rect className="vis__box vis__box--dim" x="10" y="40" width="130" height="140" rx="10" />
      <rect className="vis__box" x="260" y="40" width="130" height="140" rx="10" />
      <path className="vis__arrow" d="M160 110 H240 M228 98 L240 110 L228 122" />
      {DOTS.map(({ col, row }, i) => {
        const style = { transitionDelay: `${i * 40}ms` } as CSSProperties;
        return (
          <rect
            key={i}
            className="vis-migrate__dot"
            x={34 + col * 30}
            y={58 + row * 30}
            width="22"
            height="22"
            rx="4"
            style={style}
          />
        );
      })}
      <text className="vis__label vis__label--small" x="75" y="212" textAnchor="middle">
        {from}
      </text>
      <text className="vis__label vis__label--small" x="325" y="212" textAnchor="middle">
        {to}
      </text>
    </svg>
  );
}
