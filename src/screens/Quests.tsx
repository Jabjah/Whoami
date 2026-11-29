import { quests, ui } from '../content';
import { Icon } from '../art/Icon';
import { useNav } from '../nav/NavContext';
import { QUEST_GROUPS } from '../nav/screens';
import './story.css';
import './Quests.css';

/** Trophy wall: System "achievement unlocked" tiles over a comic page, revealed in groups. */
export function Quests() {
  const { step } = useNav();
  const groupOf = (i: number) => QUEST_GROUPS.findIndex((g) => g.includes(i));
  return (
    <div className="story quests">
      <section className="ink-panel field-sky quests__page">
        <span className="sys quests__head sys-kicker">
          ◆ {ui.quests.heading}{' '}
          <span className="mono quests__count">
            {QUEST_GROUPS.slice(0, step + 1).flat().length}/{quests.length}
          </span>
        </span>
        <ul className="quests__grid">
          {quests.map((q, i) => {
            const g = groupOf(i);
            if (g > step) return <li key={q.id} className="quests__slot" />;
            return (
              <li
                key={q.id}
                className={`sys sys--gold quests__tile${g === step ? ' is-new' : ''}`}
                style={{ animationDelay: `${(i - (QUEST_GROUPS[g]?.[0] ?? 0)) * 120}ms` }}
              >
                <span className="quests__num mono">◆ {String(i + 1).padStart(2, '0')}</span>
                <span className="quests__icon">
                  <Icon name={q.icon} size={72} />
                </span>
                <span className="quests__label">{q.label}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
