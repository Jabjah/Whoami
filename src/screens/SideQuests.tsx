import { sideQuests, ui } from '../content';
import { Badge } from '../components/Badge';
import './Screen.css';
import './SideQuests.css';

export function SideQuests() {
  return (
    <div className="screen side-quests">
      <ul className="side-quests__grid">
        {sideQuests.map((q) => (
          <li key={q.id}>
            <Badge variant="card" icon={q.icon} label={q.label} note={q.note} />
          </li>
        ))}
      </ul>
      <p className="screen__hint">{ui.hints.sideQuests}</p>
    </div>
  );
}
