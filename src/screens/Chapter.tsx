import type { CSSProperties } from 'react';
import { ui, type Chapter as ChapterData, type StageIndex } from '../content';
import { Avatar } from '../art/Avatar';
import { BossSilhouette } from '../art/BossSilhouette';
import { VISUALS } from '../art/visuals';
import { Badge } from '../components/Badge';
import { Panel } from '../components/Panel';
import { StatPanel } from '../components/StatPanel';
import { useNav } from '../nav/NavContext';
import { CHAPTER_STEP } from '../nav/screens';
import { useWorld } from '../nav/useWorld';
import './Screen.css';
import './Chapter.css';

interface ChapterProps {
  chapter: ChapterData;
}

/** One generic layout for all three chapters; chapter 3 swaps quest-complete for its three beats. */
export function Chapter({ chapter }: ChapterProps) {
  const { step } = useNav();
  const { stageIndex } = useWorld();
  const isLevelUp = step === CHAPTER_STEP.levelUp;
  const hasBeats = Boolean(chapter.beats);
  // Chapter 3's beat step uses the full width: it is the main act.
  const wide = hasBeats && step === CHAPTER_STEP.quest;
  const accentStyle = { '--chapter-accent': `var(--color-${chapter.accent})` } as CSSProperties;

  return (
    <div className={`screen chapter chapter--${chapter.id}${wide ? ' chapter--wide' : ''}`} style={accentStyle}>
      <header className="chapter__header">
        <span className="screen__eyebrow">
          {ui.chapterPrefix} {chapter.number}
        </span>
        <h1 className="chapter__company">{chapter.company}</h1>
        {chapter.role && <span className="chapter__role">{chapter.role}</span>}
        {isLevelUp && chapter.levelUpRole && (
          <span className="chapter__role chapter__role--promoted">
            {ui.promoted}: {chapter.levelUpRole}
          </span>
        )}
      </header>

      <div className="chapter__body">
        {!wide && (
          <div className="chapter__hero">
            <Avatar stage={stageIndex} size={isLevelUp ? 240 : 280} />
          </div>
        )}
        <div className="chapter__main screen__step" key={step}>
          {step === CHAPTER_STEP.scene && <SceneStep chapter={chapter} />}
          {step === CHAPTER_STEP.quest && (hasBeats ? <BeatsStep chapter={chapter} /> : <QuestStep chapter={chapter} />)}
          {step === CHAPTER_STEP.boss && <BossStep chapter={chapter} />}
          {isLevelUp && <LevelUpStep chapter={chapter} stageIndex={stageIndex} />}
        </div>
      </div>
      <p className="screen__hint">{hasBeats && step === CHAPTER_STEP.quest ? ui.hints.beats : ui.hints.details}</p>
    </div>
  );
}

function SceneStep({ chapter }: ChapterProps) {
  return (
    <div className="chapter__scene">
      <Panel title={ui.sections.setting} className="chapter__card">
        <p className="chapter__label">{chapter.setting.label}</p>
      </Panel>
      <Panel title={ui.sections.challenge} className="chapter__card" accent>
        <p className="chapter__label">{chapter.challenge.label}</p>
      </Panel>
    </div>
  );
}

function PartyRow({ chapter }: ChapterProps) {
  return (
    <div className="chapter__party">
      <span className="screen__eyebrow">{ui.sections.party}</span>
      <ul className="chapter__party-list">
        {chapter.party.members.map((m) => (
          <li key={m.id}>
            <Badge icon={m.icon} label={m.name} note={m.note} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function QuestStep({ chapter }: ChapterProps) {
  const visuals = chapter.visuals ?? [];
  return (
    <div className="chapter__quest">
      <Panel title={ui.sections.questComplete} className="chapter__card" accent>
        <p className="chapter__label">{chapter.questComplete.label}</p>
        <div className={`chapter__visuals chapter__visuals--n${visuals.length}`}>
          {visuals.map((key) => {
            const Visual = VISUALS[key];
            return (
              <div key={key} className="chapter__visual">
                <Visual active />
              </div>
            );
          })}
        </div>
      </Panel>
      <PartyRow chapter={chapter} />
    </div>
  );
}

function BeatsStep({ chapter }: ChapterProps) {
  const { openBeat, expanded, expandedBeat } = useNav();
  return (
    <div className="chapter__beats-step">
      <ol className="chapter__beats">
        {chapter.beats?.map((beat, i) => {
          const Visual = VISUALS[beat.visual];
          const open = expanded && expandedBeat === i;
          return (
            <li key={beat.id}>
              <button
                type="button"
                className={`chapter__beat${open ? ' is-open' : ''}`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => openBeat(i)}
              >
                <span className="chapter__beat-number">{beat.number}</span>
                <span className="chapter__beat-label">{beat.label}</span>
                <span className="chapter__beat-visual">
                  <Visual active />
                </span>
                {beat.badge && <span className="chapter__beat-badge">{beat.badge}</span>}
              </button>
            </li>
          );
        })}
      </ol>
      <PartyRow chapter={chapter} />
    </div>
  );
}

function BossStep({ chapter }: ChapterProps) {
  const { boss } = chapter;
  return (
    <div className="chapter__boss">
      <BossSilhouette id={boss.id} size={380} />
      <div className="chapter__boss-card">
        <span className="screen__eyebrow">{ui.sections.boss}</span>
        <h2 className="chapter__boss-name">{boss.name}</h2>
        <p className="chapter__label">{boss.threat.label}</p>
      </div>
    </div>
  );
}

function LevelUpStep({ chapter, stageIndex }: ChapterProps & { stageIndex: StageIndex }) {
  const { boss, skillsUnlocked } = chapter;
  const outcome = boss.carriesForward ? boss.openQuestion : boss.howBeaten;
  const statIds = skillsUnlocked.items.flatMap((s) => (s.statId ? [s.statId] : []));
  const chips = skillsUnlocked.items.filter((s) => !s.statId);
  const from = (stageIndex > 0 ? stageIndex - 1 : 0) as StageIndex;
  return (
    <div className="chapter__levelup">
      <div className="chapter__levelup-top">
        <BossSilhouette id={boss.id} defeated={!boss.carriesForward} size={130} />
        <div className="chapter__levelup-outcome">
          <span className="screen__eyebrow">
            {boss.carriesForward ? ui.sections.carriesForward : ui.sections.howBeaten}
          </span>
          <p className="chapter__label">{outcome.label}</p>
        </div>
        <div className="chapter__levelup-badge">
          <span className="chapter__levelup-title">{ui.levelUp}</span>
          <span className="chapter__levelup-levels">
            {ui.levelPrefix} {chapter.levelFrom} → {chapter.levelTo}
          </span>
        </div>
      </div>
      {chips.length > 0 && (
        <div className="chapter__skills">
          <span className="screen__eyebrow">{ui.sections.skillsUnlocked}</span>
          {chips.map((s) => (
            <Badge key={s.label} label={s.label} accent />
          ))}
        </div>
      )}
      <StatPanel stageIndex={stageIndex} animateFrom={from} highlightIds={statIds} compact />
    </div>
  );
}
