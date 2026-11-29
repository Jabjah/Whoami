import type { CSSProperties, ReactNode } from 'react';
import { ui, type PartyMember, type VisualKey } from '../content';
import { Icon } from '../art/Icon';
import { VISUALS } from '../art/visuals';
import './Comic.css';

export type PanelState = 'hidden' | 'current' | 'past';

/** Panel state for a panel revealed at `at`: hidden before, full strength when newest, dimmed after. */
export function panelState(at: number, step: number, keepCurrent = false): PanelState {
  if (step < at) return 'hidden';
  if (step === at || keepCurrent) return 'current';
  return 'past';
}

interface InkPanelProps {
  state?: PanelState;
  /** Flat colour field class, e.g. "field-sunset". */
  field?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** INK: a comic panel with a thick ink border, flat colour field and halftone. */
export function InkPanel({ state = 'current', field = 'field-cream', className, style, children }: InkPanelProps) {
  return (
    <section className={`ink-panel ${field} is-${state}${className ? ` ${className}` : ''}`} style={style}>
      {state !== 'hidden' && children}
    </section>
  );
}

/** INK: yellow narration caption box. */
export function Caption({ children, small, className }: { children: ReactNode; small?: boolean; className?: string }) {
  return <span className={`caption${small ? ' caption--sm' : ''}${className ? ` ${className}` : ''}`}>{children}</span>;
}

/** SYSTEM: a visual drawn on a navy System screen. */
export function VisualScreen({ visual, width }: { visual: VisualKey; width?: number }) {
  const Visual = VISUALS[visual];
  return (
    <div className="vis-screen sys" style={width ? { width } : undefined}>
      <Visual active />
    </div>
  );
}

/** SYSTEM: the party members as a small strip. */
export function PartyStrip({
  members,
  layout = 'row',
  notes = true,
}: {
  members: PartyMember[];
  layout?: 'row' | 'column' | 'compact' | 'inline';
  /** Show the small caption under each name (kept off where the page is already busy). */
  notes?: boolean;
}) {
  return (
    <div className={`party sys party--${layout}`}>
      <span className="sys-kicker">◆ {ui.sections.party}</span>
      <ul className="party__list">
        {members.map((m) => (
          <li key={m.id} className="party__member">
            <span className="party__icon">
              <Icon name={m.icon} size={layout === 'compact' ? 24 : 40} />
            </span>
            <span className="party__text">
              <span className="party__name">{m.name}</span>
              {notes && m.note && <span className="party__note mono">{m.note}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
