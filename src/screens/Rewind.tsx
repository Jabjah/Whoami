import { ui } from '../content';
import { CatalogMotif } from '../art/CatalogMotif';
import { Caption } from '../components/Comic';
import { useNav } from '../nav/NavContext';
import './story.css';
import './Rewind.css';

/**
 * Step 0: the full sheet now, "Rewind". Step 1: everything drains to level 1, "Years earlier…".
 * Step 2: the sheet docks to the rail; a comic panel opens the story at level 1.
 */
export function Rewind() {
  const { step } = useNav();
  return (
    <>
      {step < 2 && (
        <div className="story story--over rewind__over">
          <Caption className={`rewind__cap${step === 1 ? ' is-earlier' : ''}`} key={step}>
            {step === 0 ? `◀◀ ${ui.rewind.title}` : ui.rewind.caption}
          </Caption>
          {step === 1 && <div className="rewind__scan" aria-hidden="true" />}
        </div>
      )}
      {step === 2 && (
        <div className="story rewind">
          <section className="ink-panel field-lilac is-current rewind__page">
            <Caption className="rewind__page-cap">{ui.rewind.caption}</Caption>
            <h1 className="comic-title rewind__title">{ui.rewind.subtitle}</h1>
            <div className="sys sys--gold rewind__motif">
              <CatalogMotif tier={0} size={200} />
            </div>
          </section>
        </div>
      )}
    </>
  );
}
