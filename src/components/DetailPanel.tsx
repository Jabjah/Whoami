import type { ReactNode } from 'react';
import { ui } from '../content';
import './DetailPanel.css';

interface OverlayProps {
  kicker: string;
  heading: string;
  onClose: () => void;
  /** A click inside the box (an open detail: next step, closing on the last). */
  onBoxClick?: () => void;
  /** Taller box for a card or detail step with a visual. */
  wide?: boolean;
  /** Step dots for a detail with more than one step: [current (0-based), total]. */
  progress?: [number, number];
  /** The key hint in the corner; defaults to "Esc · close". */
  hint?: string;
  children: ReactNode;
}

/** A System panel over the content area (the hero stays visible): presenter notes, a card or a detail step. */
export function Overlay({ kicker, heading, onClose, onBoxClick, wide, progress, hint, children }: OverlayProps) {
  return (
    <div className="overlay" data-no-advance onClick={onClose}>
      <div
        className={`overlay__box sys${wide ? ' overlay__box--wide' : ''}${progress ? ' overlay__box--steps' : ''}${
          onBoxClick ? ' is-clickable' : ''
        }`}
        onClick={(e) => {
          e.stopPropagation();
          onBoxClick?.();
        }}
      >
        <header className="overlay__header">
          <div>
            <span className="sys-kicker">◆ {kicker}</span>
            <h2 className="overlay__heading">{heading}</h2>
          </div>
          <div className="overlay__corner">
            {progress && progress[1] > 1 && (
              <span className="overlay__dots" aria-label={`${progress[0] + 1} / ${progress[1]}`}>
                {Array.from({ length: progress[1] }, (_, i) => (
                  <i
                    key={i}
                    className={`overlay__dot${i === progress[0] ? ' is-on' : i < progress[0] ? ' is-done' : ''}`}
                  />
                ))}
              </span>
            )}
            <span className="overlay__close mono">{hint ?? ui.hints.close}</span>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
