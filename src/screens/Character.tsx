import { ui } from '../content';
import { Caption } from '../components/Comic';
import './story.css';
import './Character.css';

/** The full character sheet is drawn by the persistent sheet; this adds the narration caption. */
export function Character() {
  return (
    <div className="story story--over">
      <Caption className="character__cap">{ui.character.caption}</Caption>
    </div>
  );
}
