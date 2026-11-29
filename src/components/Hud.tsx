import type { MouseEvent } from 'react';
import { screens, ui } from '../content';
import { CatalogMotif } from '../art/CatalogMotif';
import { useTween } from '../hooks/useTween';
import { useNav } from '../nav/NavContext';
import { SCREENS, cardsAt, lastStep } from '../nav/screens';
import { useWorld } from '../nav/useWorld';
import './Hud.css';

/** Keep keyboard focus on the page so Space/Enter keep driving navigation. */
const noFocus = (e: MouseEvent) => e.preventDefault();

/** The System strip: level, screen name, progress pips, catalog motif, hint, prev/next. */
export function Hud() {
  const { screenId, index, step, next, prev, canReturnToSkills, returnToSkills } = useNav();
  const { level, motifTier } = useWorld();
  const shownLevel = useTween(level, 900);
  const cardCount = cardsAt(screenId, step).length;
  const cardHint = cardCount > 1 ? ui.hints.cards : cardCount === 1 ? ui.hints.card : '';
  const hint =
    screenId === 'side-quests'
      ? `${ui.hints.cards}   ${ui.hints.back}`
      : [
          cardHint,
          ui.hints.notes,
          screenId === 'character' || screenId === 'final' || (screenId === 'chapter-3' && step === lastStep(index))
            ? ui.hints.sideQuests
            : '',
        ]
          .filter(Boolean)
          .join('   ');

  return (
    <header className={`hud sys${screenId === 'title' ? ' is-off' : ''}`} data-no-advance>
      <span className="hud__lv lv-badge">
        {ui.levelPrefix} <span className="mono">{Math.round(shownLevel)}</span>
      </span>
      <span className="hud__screen">{screens[screenId].name}</span>
      <ol className="hud__pips" aria-label={ui.progressLabel}>
        {SCREENS.map((s, i) => (
          <li key={s.id}>
            <i className={`hud__pip${i < index ? ' is-done' : ''}${i === index ? ' is-on' : ''}`} />
          </li>
        ))}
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
