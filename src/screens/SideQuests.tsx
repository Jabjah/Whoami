import { sideQuests, ui } from '../content';
import { Icon } from '../art/Icon';
import './story.css';
import './SideQuests.css';

export function SideQuests() {
  return (
    <div className="story side-quests">
      <section className="ink-panel field-teal side-quests__page">
        <span className="sys side-quests__head sys-kicker">◆ {ui.screenNames['side-quests']}</span>
        <ul className="side-quests__grid">
          {sideQuests.map((q, i) => (
            <li key={q.id} className="sys side-quests__tile" style={{ animationDelay: `${i * 70}ms` }}>
              <span className="side-quests__icon">
                <Icon name={q.icon} size={60} />
              </span>
              <span className="side-quests__label">{q.label}</span>
              {q.note && <span className="side-quests__note">{q.note}</span>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
