import { profile, ui } from '../content';
import { Avatar } from '../art/Avatar';
import { CatalogMotif } from '../art/CatalogMotif';
import { useTween } from '../hooks/useTween';
import { useNav } from '../nav/NavContext';
import { useWorld } from '../nav/useWorld';
import './Hero.css';

/**
 * The world and its hero. Mounted once and never unmounted.
 * On the cover the hero stands on the right; on "Press start" the same hero, sun and name
 * settle into the left column (CSS transitions on transform) and the content area opens beside it.
 */
export function Hero() {
  const { screenId, step } = useNav();
  const { stage, level, levelUpNow, loading } = useWorld();
  const cover = screenId === 'title';
  const shownLevel = useTween(level, levelUpNow ? 1200 : 900);

  return (
    <div className={`world ${cover ? 'world--cover' : 'world--column'}`}>
      <div className="world__frame">
        <div className="world__sun" aria-hidden="true" />
        <div className="world__hero" aria-hidden="true">
          <Avatar stage={stage} size={520} />
        </div>

        {/* cover only */}
        <span className="caption world__class world__cover-only">{profile.classLine}</span>
        <div className="sys world__motif world__cover-only" aria-hidden="true">
          <CatalogMotif tier={3} size={150} />
        </div>
        <span className="sys world__start mono world__cover-only">▶ {ui.pressStart}</span>

        {/* column only */}
        <div className="world__plate world__column-only" aria-hidden="true" />
        <span className={`world__lv lv-badge world__column-only${loading ? ' is-loading' : ''}`}>
          {ui.levelPrefix} <span className="mono">{Math.round(shownLevel)}</span>
        </span>
        {levelUpNow && !cover && (
          <span key={`${screenId}-${step}`} className="world__burst" role="status">
            <span className="world__burst-shape">
              <span>{ui.levelUp}</span>
            </span>
          </span>
        )}

        {/* the name: giant on the cover, a nameplate in the column */}
        <h1 className="comic-title world__name">{profile.name}</h1>
      </div>
    </div>
  );
}
