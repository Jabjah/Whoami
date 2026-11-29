import type { ReactNode } from 'react';
import { ui } from '../content';
import './DetailPanel.css';

interface OverlayProps {
  kicker: string;
  heading: string;
  onClose: () => void;
  /** Taller box for a side-quest card with a visual. */
  wide?: boolean;
  children: ReactNode;
}

/** A System panel over the content area (the hero stays visible): presenter notes or a side-quest card. */
export function Overlay({ kicker, heading, onClose, wide, children }: OverlayProps) {
  return (
    <div className="overlay" data-no-advance onClick={onClose}>
      <div className={`overlay__box sys${wide ? ' overlay__box--wide' : ''}`} onClick={(e) => e.stopPropagation()}>
        <header className="overlay__header">
          <div>
            <span className="sys-kicker">◆ {kicker}</span>
            <h2 className="overlay__heading">{heading}</h2>
          </div>
          <span className="overlay__close mono">{ui.hints.close}</span>
        </header>
        {children}
      </div>
    </div>
  );
}
