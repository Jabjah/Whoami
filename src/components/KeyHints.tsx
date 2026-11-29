import { ui } from '../content';
import './KeyHints.css';

/** Small overlay listing the presenter keys (toggle with H). */
export function KeyHints({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <aside className="key-hints sys" data-no-advance>
      <h2 className="key-hints__title sys-kicker">◆ {ui.keyHintsTitle}</h2>
      <ul className="key-hints__list">
        {ui.keyHints.map((hint) => (
          <li key={hint.action} className="key-hints__row">
            <span className="key-hints__keys">
              {hint.keys.map((k) => (
                <kbd key={k} className="key-hints__key">
                  {k}
                </kbd>
              ))}
            </span>
            <span className="key-hints__action">{hint.action}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
