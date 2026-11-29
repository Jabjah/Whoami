import { finalScreen, ui } from '../content';
import { BossSilhouette } from '../art/BossSilhouette';
import { CatalogMotif } from '../art/CatalogMotif';
import { useNav } from '../nav/NavContext';
import { useWorld } from '../nav/useWorld';
import './Screen.css';
import './Final.css';

/** Step 0: the boss carries forward + point of view. Step 1: to be continued. */
export function Final() {
  const { step } = useNav();
  const { motifTier } = useWorld();
  return (
    <div className="screen final">
      {step === 0 ? (
        <div className="final__pov screen__step" key="pov">
          <div className="final__boss">
            <BossSilhouette id={finalScreen.bossId} size={340} />
            <span className="final__caption">{finalScreen.bossCaption}</span>
          </div>
          <div className="final__lines">
            <span className="screen__eyebrow">{finalScreen.heading}</span>
            <ol className="final__list">
              {finalScreen.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
            <ul className="final__qualities">
              {finalScreen.qualities.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="final__next screen__step" key="next">
          <CatalogMotif tier={motifTier} size={380} />
          <p className="final__continued">{finalScreen.nextQuest.label}</p>
          <p className="final__sub">{finalScreen.nextQuest.sub}</p>
        </div>
      )}
      <p className="screen__hint">{ui.hints.sideQuests}</p>
    </div>
  );
}
