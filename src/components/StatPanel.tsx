import { useEffect, useState } from 'react';
import { stats, type StageIndex, type StatId } from '../content';
import { StatBar } from './StatBar';
import './StatPanel.css';

export interface StatPanelProps {
  stageIndex: StageIndex;
  /** When set, bars mount at this stage's values and animate to `stageIndex`. */
  animateFrom?: StageIndex;
  /** Stats to emphasise (e.g. skills just unlocked); the rest are muted. */
  highlightIds?: StatId[];
  compact?: boolean;
}

export function StatPanel({ stageIndex, animateFrom, highlightIds, compact }: StatPanelProps) {
  const [shownStage, setShownStage] = useState<StageIndex>(animateFrom ?? stageIndex);

  useEffect(() => {
    if (shownStage === stageIndex) return;
    // Wait a frame so bars paint at the old values before animating.
    const frame = requestAnimationFrame(() => setShownStage(stageIndex));
    return () => cancelAnimationFrame(frame);
  }, [stageIndex, shownStage]);

  const hasHighlights = (highlightIds?.length ?? 0) > 0;
  return (
    <div className={`stat-panel${compact ? ' stat-panel--compact' : ''}`}>
      {stats.map((s) => {
        const emphasis = highlightIds?.includes(s.id) ?? false;
        return (
          <StatBar
            key={s.id}
            label={s.label}
            value={s.values[shownStage]}
            from={animateFrom === undefined ? undefined : s.values[animateFrom]}
            levelling={s.levelling}
            tag={s.tag}
            highlight={s.tier === 'top'}
            emphasis={emphasis}
            muted={hasHighlights && !emphasis && s.tier !== 'top'}
          />
        );
      })}
    </div>
  );
}
