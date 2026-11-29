import { ui } from '../content';
import { CatalogMotif } from '../art/CatalogMotif';
import { useTween } from '../hooks/useTween';
import { useNav } from '../nav/NavContext';
import { SCREENS, chapterFor } from '../nav/screens';
import { useWorld } from '../nav/useWorld';
import './Hud.css';

/** Persistent heads-up display: level, catalog motif, screen name, progress. */
export function Hud() {
  const { screenId, index, step, screen } = useNav();
  const { level, motifTier } = useWorld();
  const shownLevel = useTween(level, 700);
  const chapter = chapterFor(screenId);

  return (
    <header className="hud" data-no-advance>
      <div className="hud__level">
        <span className="hud__level-prefix">{ui.levelPrefix}</span>
        <span className="hud__level-value">{Math.round(shownLevel)}</span>
      </div>
      <div className="hud__motif">
        <CatalogMotif tier={motifTier} size={72} />
      </div>
      <div className="hud__name">
        <span>{ui.screenNames[screenId]}</span>
        {chapter && <span className="hud__company">{chapter.company}</span>}
      </div>
      <ol className="hud__progress" aria-label={ui.progressLabel}>
        {SCREENS.map((s, i) => (
          <li
            key={s.id}
            className={`hud__pip${i < index ? ' is-done' : ''}${i === index ? ' is-current' : ''}`}
          >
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
    </header>
  );
}
