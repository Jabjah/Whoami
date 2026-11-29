import type { ReactNode } from 'react';
import './Panel.css';

interface PanelProps {
  title?: string;
  children: ReactNode;
  className?: string;
  /** Uses the accent border. */
  accent?: boolean;
}

/** A framed box: the basic HUD/RPG window. */
export function Panel({ title, children, className, accent }: PanelProps) {
  return (
    <section className={`panel${accent ? ' panel--accent' : ''}${className ? ` ${className}` : ''}`}>
      {title && <h2 className="panel__title">{title}</h2>}
      <div className="panel__body">{children}</div>
    </section>
  );
}
