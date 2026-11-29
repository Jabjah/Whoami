import { useTween } from '../hooks/useTween';
import './StatBar.css';

export interface StatBarProps {
  label: string;
  /** 0–100 */
  value: number;
  /** Start value for the count-up on mount. */
  from?: number;
  /** Animated XP shimmer: still levelling up. */
  levelling?: boolean;
  tag?: string;
  /** Top-tier styling (the two highest stats). */
  highlight?: boolean;
  /** Just unlocked in this chapter. */
  emphasis?: boolean;
  /** De-emphasised while other bars are emphasised. */
  muted?: boolean;
}

export function StatBar({ label, value, from, levelling, tag, highlight, emphasis, muted }: StatBarProps) {
  const shown = useTween(value, 700, from);
  const pct = Math.max(0, Math.min(100, shown));
  const cls = [
    'stat-bar',
    highlight && 'stat-bar--highlight',
    emphasis && 'stat-bar--emphasis',
    levelling && 'stat-bar--levelling',
    muted && 'stat-bar--muted',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <div className={cls}>
      <div className="stat-bar__label">
        <span className="stat-bar__name">{label}</span>
        {tag && <span className="stat-bar__tag">{tag}</span>}
      </div>
      <div className="stat-bar__track">
        <div className="stat-bar__fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="stat-bar__value">{Math.round(shown)}</span>
    </div>
  );
}
