import { chapters, finalScreen } from '../content';
import { BossSilhouette } from '../art/BossSilhouette';
import { CatalogMotif } from '../art/CatalogMotif';
import { Caption, panelState } from '../components/Comic';
import { useNav } from '../nav/NavContext';
import { FINAL_LINE_STEPS } from '../nav/screens';
import './story.css';
import './Final.css';

const boss = chapters.find((c) => c.boss.id === finalScreen.bossId)?.boss;

/**
 * The full sheet sits on the left half; one large comic panel on the right:
 * step 0 the unbeaten boss, steps 1–3 one point-of-view line each, then "to be continued".
 */
export function Final() {
  const { step } = useNav();
  const continued = step > FINAL_LINE_STEPS;
  return (
    <div className="story story--right final">
      <section className={`ink-panel field-night is-current final__panel${continued ? ' is-continued' : ''}`}>
        <div className="final__glow" aria-hidden="true" />
        <div className="final__boss-art">
          <BossSilhouette id={finalScreen.bossId} size={400} />
        </div>
        <div className="sys sys--warn final__card">
          <span className="sys-kicker">◆ {finalScreen.bossCaption}</span>
          {boss && <h2 className="final__boss-name">{boss.name}</h2>}
        </div>
        <ol className="final__lines">
          {finalScreen.lines.map((line, i) => {
            const state = panelState(i + 1, step, continued);
            if (state === 'hidden') return null;
            return (
              <li key={line} className={`final__line is-${state}`}>
                <Caption>{line}</Caption>
              </li>
            );
          })}
        </ol>
        {continued && (
          <>
            <div className="sys sys--gold final__loot">
              <span className="sys-kicker final__loot-k">◆ {finalScreen.nextQuest.sub}</span>
              <div className="final__loot-body">
                <CatalogMotif tier={4} size={140} />
                <ul className="final__affixes">
                  {finalScreen.qualities.map((q) => (
                    <li key={q}>+ {q}</li>
                  ))}
                </ul>
              </div>
            </div>
            <Caption className="final__continued">{finalScreen.nextQuest.label}…</Caption>
          </>
        )}
      </section>
    </div>
  );
}
