import { ui } from '../content';
import './DetailPanel.css';

export interface DetailSection {
  title: string;
  lines: string[];
}

interface DetailPanelProps {
  heading: string;
  sections: DetailSection[];
  onClose: () => void;
}

/** System panel over the story stage (the character sheet stays visible) listing the `details` lines. */
export function DetailPanel({ heading, sections, onClose }: DetailPanelProps) {
  return (
    <div className="detail-panel" data-no-advance onClick={onClose}>
      <div className="detail-panel__box sys" onClick={(e) => e.stopPropagation()}>
        <header className="detail-panel__header">
          <h2 className="detail-panel__heading">
            <i className="dia" aria-hidden="true" /> {heading}
          </h2>
          <span className="detail-panel__close mono">{ui.hints.close}</span>
        </header>
        <div className={`detail-panel__sections detail-panel__sections--n${Math.min(sections.length, 3)}`}>
          {sections.map((s, i) => (
            <section key={i} className="detail-panel__section">
              <h3 className="detail-panel__title sys-kicker">◆ {s.title}</h3>
              <ul className="detail-panel__lines">
                {s.lines.map((line, j) => (
                  <li key={j}>{line}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
