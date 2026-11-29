import type { MouseEvent } from 'react';
import { screens, ui } from '../content';
import { CatalogMotif } from '../art/CatalogMotif';
import { useTween } from '../hooks/useTween';
import { useNav } from '../nav/NavContext';
import { SCREENS, openKeysAt } from '../nav/screens';
import { useWorld } from '../nav/useWorld';
import './Hud.css';

/** Keep keyboard focus on the page so Space/Enter keep driving navigation. */
const noFocus = (e: MouseEvent) => e.preventDefault();

/** The System strip: level, screen name, progress pips, catalog motif, hint, prev/next. */
export function Hud() {
  const { screenId, index, step, next, prev, goTo, canReturnToSkills, returnToSkills } = useNav();
  const { level, motifTier } = useWorld();
  const shownLevel = useTween(level, 900);
  const cardHint = ui.hints.open(openKeysAt(screenId, step));
  // The E (notes) and S (side quests) keys still work; they are listed in the H overlay only.
  const hint = cardHint;

  return (
    <header className={`hud sys${screenId === 'title' ? ' is-off' : ''}`} data-no-advance>
      <span className="hud__lv lv-badge">
        {ui.levelPrefix} <span className="mono">{Math.round(shownLevel)}</span>
      </span>
      <span className="hud__screen">{screens[screenId].name}</span>
      <ol className="hud__pips" aria-label={ui.progressLabel}>
        {SCREENS.map((s, i) => {
          const label = ui.jumpTo(screens[s.id].crumb || screens[s.id].name);
          return (
            <li key={s.id}>
              {/* goTo moves to the screen's first beat and closes any open detail or notes; it never sets the B return. */}
              <button
                type="button"
                className="hud__pip-btn"
                onMouseDown={noFocus}
                onClick={() => goTo(s.id, 0)}
                aria-label={label}
                aria-current={i === index ? 'step' : undefined}
                title={label}
              >
                <i className={`hud__pip${i < index ? ' is-done' : ''}${i === index ? ' is-on' : ''}`} />
              </button>
            </li>
          );
        })}
      </ol>
      <div className="hud__cat">
        <span className="hud__cat-art">
          <CatalogMotif tier={motifTier} size={56} />
        </span>
        <span className="mono">
          {ui.catalog} {ui.tiers[motifTier]}
        </span>
      </div>
      {canReturnToSkills && screenId !== 'character' && (
        <button type="button" className="hud__return mono" onMouseDown={noFocus} onClick={returnToSkills}>
          {ui.skillsReturn}
        </button>
      )}
      <span className="hud__hint mono">{hint}</span>
      <nav className="hud__nav">
        <button
          type="button"
          className="hud__btn"
          onMouseDown={noFocus}
          onClick={prev}
          disabled={index === 0 && step === 0}
          aria-label={ui.buttons.prev}
        >
          ◀
        </button>
        <button type="button" className="hud__btn" onMouseDown={noFocus} onClick={next} aria-label={ui.buttons.next}>
          ▶
        </button>
      </nav>
    </header>
  );
}
