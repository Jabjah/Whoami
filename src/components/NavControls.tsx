import type { MouseEvent } from 'react';
import { ui } from '../content';
import { useNav } from '../nav/NavContext';
import './NavControls.css';

/** Keep keyboard focus on the page so Space/Enter keep driving navigation. */
const noFocus = (e: MouseEvent) => e.preventDefault();

/** Small on-screen previous / next buttons. */
export function NavControls() {
  const { next, prev, index, step } = useNav();
  return (
    <nav className="nav-controls" data-no-advance>
      <button
        type="button"
        className="nav-controls__btn"
        onMouseDown={noFocus}
        onClick={prev}
        disabled={index === 0 && step === 0}
        aria-label={ui.buttons.prev}
      >
        ◀
      </button>
      <button type="button" className="nav-controls__btn" onMouseDown={noFocus} onClick={next} aria-label={ui.buttons.next}>
        ▶
      </button>
    </nav>
  );
}
