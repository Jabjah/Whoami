import type { CSSProperties } from 'react';
import { profile, stats, ui, type Stat } from '../content';
import { Avatar } from '../art/Avatar';
import { CatalogMotif } from '../art/CatalogMotif';
import { useTween } from '../hooks/useTween';
import { feedsOf, useWorld } from '../nav/useWorld';
import './CharacterSheet.css';

interface RowProps {
  stat: Stat;
  value: number;
  duration: number;
  fed: boolean;
  fresh: boolean;
  unlocked: boolean;
}

function SheetRow({ stat, value, duration, fed, fresh, unlocked }: RowProps) {
  const shown = useTween(value, duration);
  const pct = Math.max(0, Math.min(100, shown));
  const cls = [
    'srow',
    stat.tier === 'top' && 'srow--sig',
    stat.levelling && 'srow--lvl',
    stat.tier === 'low' && 'srow--low',
    fed && 'is-fed',
    fresh && 'is-fresh',
    unlocked && 'is-unlocked',
  ]
    .filter(Boolean)
    .join(' ');
  const tag = stat.tier === 'top' ? ui.sheet.signatureTag : stat.tag;
  return (
    <li className={cls}>
      <i className="srow__dia" aria-hidden="true" />
      <span className="srow__lbl">
        <span className="srow__full">{stat.label}</span>
        <span className="srow__short">{stat.short}</span>
        {tag && <span className="srow__tag">{tag}</span>}
      </span>
      <span className="srow__val mono">{Math.round(shown)}</span>
      <b className="srow__bar">
        {stat.levelling && <b className="srow__goal" />}
        <i style={{ width: `${pct}%` }} />
      </b>
    </li>
  );
}

/**
 * The System's character sheet. Mounted once at app level and never unmounted:
 * it moves between `full`, `rail` and `expanded` with CSS transitions while the
 * story plays on the stage beside it.
 */
export function CharacterSheet() {
  const world = useWorld();
  const { sheetMode, sheetPlacement, stageIndex, level, motifTier, chapter, chapterStep } = world;
  const shownLevel = useTween(level, sheetMode === 'expanded' ? 1400 : 900);
  const duration = sheetMode === 'expanded' ? 1400 : 900;
  const fresh = chapter && chapterStep ? feedsOf(chapter, chapterStep) : [];
  const levelUp = sheetMode === 'expanded' && chapter ? chapter : undefined;

  return (
    <aside
      className={`sheet sheet--${sheetMode} sheet--at-${sheetPlacement}`}
      aria-hidden={sheetMode === 'hidden'}
      data-no-advance
      style={{ '--motif-tier': motifTier } as CSSProperties}
    >
      <div className="sheet__holo sys">
        <header className="sheet__head">
          <div className="sheet__portrait">
            <div className="sheet__avatar" key={stageIndex}>
              <Avatar stage={stageIndex} size={240} />
            </div>
          </div>
          <div className="sheet__id">
            <span className="sheet__lv lv-badge">
              {ui.levelPrefix} <span className="mono">{Math.round(shownLevel)}</span>
            </span>
            <span className="sheet__name">{profile.name}</span>
            <span className="sheet__class">{profile.classLine}</span>
          </div>
          <div className="sheet__motif">
            <div className="sheet__motif-art" key={motifTier}>
              <CatalogMotif tier={motifTier} size={160} />
            </div>
            <span className="sheet__motif-label mono">
              <span className="sheet__motif-word">{ui.sheet.catalog} </span>
              {ui.sheet.tiers[motifTier]}
            </span>
          </div>
        </header>

        {levelUp && (
          <section className="sheet__levelup">
            <span className="sheet__levelup-title">{ui.levelUp}</span>
            <span className="sheet__levelup-range mono">
              {ui.levelPrefix} {levelUp.levelFrom} → {levelUp.levelTo}
            </span>
            {levelUp.levelUpRole && (
              <span className="sheet__levelup-role">
                {ui.promoted}: {levelUp.levelUpRole}
              </span>
            )}
            <span className="sys-kicker sheet__levelup-k">◆ {ui.sections.skillsUnlocked}</span>
            <ul className="sheet__skills">
              {levelUp.skillsUnlocked.items.map((s, i) => (
                <li key={s.label} style={{ animationDelay: `${200 + i * 140}ms` }}>
                  <i className="dia" aria-hidden="true" />
                  {s.label}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="sheet__status">
          <div className="sheet__status-head mono">
            <span>◆ {ui.sheet.status}</span>
            <span>
              {ui.levelPrefix} {Math.round(shownLevel)} · {ui.sheet.classShort}
            </span>
          </div>
          <ol className="sheet__rows">
            {stats.map((s) => (
              <SheetRow
                key={s.id}
                stat={s}
                value={s.values[stageIndex]}
                duration={duration}
                fed={world.fed.includes(s.id)}
                fresh={fresh.includes(s.id)}
                unlocked={world.unlocked.includes(s.id)}
              />
            ))}
          </ol>
        </div>
      </div>
    </aside>
  );
}
