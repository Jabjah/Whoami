import { profile, ui } from '../content';
import { Avatar } from '../art/Avatar';
import { StatPanel } from '../components/StatPanel';
import { useWorld } from '../nav/useWorld';
import './Screen.css';
import './CharacterSheet.css';

export function CharacterSheet() {
  const { stageIndex } = useWorld();
  return (
    <div className="screen character">
      <div className="character__hero">
        <Avatar stage={stageIndex} size={300} />
        <h1 className="character__name">{profile.name}</h1>
        <p className="character__class">{profile.classLine}</p>
      </div>
      <div className="character__stats">
        <StatPanel stageIndex={stageIndex} />
      </div>
      <p className="screen__hint">{ui.hints.sideQuests}</p>
    </div>
  );
}
