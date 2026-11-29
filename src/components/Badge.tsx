import type { IconName } from '../content';
import { Icon } from '../art/Icon';
import './Badge.css';

interface BadgeProps {
  label: string;
  icon?: IconName;
  note?: string;
  /** Larger card layout (icon above text). */
  variant?: 'chip' | 'card';
  accent?: boolean;
}

export function Badge({ label, icon, note, variant = 'chip', accent }: BadgeProps) {
  return (
    <div className={`badge badge--${variant}${accent ? ' badge--accent' : ''}`}>
      {icon && (
        <span className="badge__icon">
          <Icon name={icon} size={variant === 'card' ? 64 : 36} />
        </span>
      )}
      <span className="badge__text">
        <span className="badge__label">{label}</span>
        {note && <span className="badge__note">{note}</span>}
      </span>
    </div>
  );
}
