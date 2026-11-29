import { ui } from '../content';
import { Avatar } from '../art/Avatar';
import { CatalogMotif } from '../art/CatalogMotif';
import { StatPanel } from '../components/StatPanel';
import { useNav } from '../nav/NavContext';
import { useWorld } from '../nav/useWorld';
import './Screen.css';
import './Rewind.css';

/** Step 0: the current sheet with a rewind banner. Step 1: everything drains back to level 1. */
export function Rewind() {
  const { step } = useNav();
  const { stageIndex, motifTier } = useWorld();
  const drained = step >= 1;
  return (
    <div className={`screen rewind${drained ? ' rewind--drained' : ''}`}>
      <div className="rewind__banner">
        <span className="rewind__symbol" aria-hidden="true">
          ◀◀
        </span>
        <span>{drained ? ui.rewind.subtitle : ui.rewind.title}</span>
      </div>
      <div className="rewind__body">
        <div className="rewind__hero">
          <Avatar stage={stageIndex} size={260} />
          <CatalogMotif tier={motifTier} size={140} />
        </div>
        <div className="rewind__stats">
          <StatPanel stageIndex={stageIndex} compact />
        </div>
      </div>
    </div>
  );
}
