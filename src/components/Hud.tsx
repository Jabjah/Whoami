import type { MouseEvent } from 'react';
import { ui } from '../content';
import { CatalogMotif } from '../art/CatalogMotif';
import { useTween } from '../hooks/useTween';
import { useNav } from '../nav/NavContext';
import { SCREENS, chapterFor } from '../nav/screens';
import { useWorld } from '../nav/useWorld';
import './Hud.css';

/** Keep keyboard focus on the page so Space/Enter keep driving navigation. */
const noFocus = (e: MouseEvent) => e.preventDefault();

/** The System strip: level, screen name, progress pips with step ticks, catalog motif, hint, prev/next. */
export function Hud() {
  const { screenId, index, step, screen, next, prev } = useNav();
  const { level, motifTier } = useWorld();
  const shownLevel = useTween(level, 900);
  const chapter = chapterFor(screenId);
  const hint =
    screenId === 'chapter-3'
      ? ui.hints.beats
      : screen.hasDetails
        ? ui.hints.details
        : screenId === 'character' || screenId === 'final'
          ? ui.hints.sideQuests
          : screenId === 'side-quests'
            ? ui.hints.back
            : null;

  return (
    <header className="hud sys" data-no-advance>
      <span className="hud__lv lv-badge">
        {ui.levelPrefix} <span className="mono">{Math.round(shownLevel)}</span>
      </span>
      <div className="hud__name">
        <span className="hud__screen">{ui.screenNames[screenId]}</span>
        {chapter && <span className="hud__company">{chapter.company}</span>}
      </div>
      <ol className="hud__pips" aria-label={ui.progressLabel}>
        {SCREENS.map((s, i) => (
          <li key={s.id} className="hud__pip-wrap">
            <i className={`hud__pip${i < index ? ' is-done' : ''}${i === index ? ' is-on' : ''}`} />
            {i === index && screen.steps > 1 && (
              <span className="hud__ticks">
                {Array.from({ length: screen.steps }, (_, t) => (
                  <span key={t} className={`hud__tick${t <= step ? ' is-on' : ''}`} />
                ))}
              </span>
            )}
          </li>
        ))}
      </ol>
      <div className="hud__cat">
        <span className="hud__cat-art">
          <CatalogMotif tier={motifTier} size={56} />
        </span>
        <span className="mono">
          {ui.sheet.catalog} {ui.sheet.tiers[motifTier]}
        </span>
      </div>
      {hint && <span className="hud__hint mono">{hint}</span>}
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
