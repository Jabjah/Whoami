import { quests, ui } from '../content';
import { Badge } from '../components/Badge';
import './Screen.css';
import './Quests.css';

/** Trophy wall: one badge per completed quest, rendered from content. */
export function Quests() {
  return (
    <div className="screen quests">
      <ul className="quests__wall">
        {quests.map((q) => (
          <li key={q.id}>
            <Badge variant="card" icon={q.icon} label={q.label} accent />
          </li>
        ))}
      </ul>
      <p className="screen__hint">{ui.hints.details}</p>
    </div>
  );
}
