import type { Chapter as ChapterData } from '../content';
import { ui } from '../content';
import { BossSilhouette } from '../art/BossSilhouette';
import { Caption, InkPanel, PartyStrip, VisualScreen, panelState } from '../components/Comic';
import { useNav } from '../nav/NavContext';
import { chapterSteps } from '../nav/screens';
import './story.css';
import './Chapter.css';

interface ChapterProps {
  chapter: ChapterData;
}

/**
 * One comic page per chapter. Panels appear one per step; earlier panels stay but dim.
 * Chapters 1–2: setting, challenge, quest complete, boss, level up.
 * Chapter 3: setting, challenge, three quest beats, boss, level up.
 */
export function Chapter({ chapter }: ChapterProps) {
  const { step } = useNav();
  const steps = chapterSteps(chapter);
  const at = (kind: string, index = 0) =>
    steps.findIndex((s) => s.kind === kind && (s.kind !== 'beat' || s.index === index));
  const levelUpAt = at('levelUp');
  const isLevelUp = step >= levelUpAt;
  const bossAt = at('boss');
  const hasBeats = Boolean(chapter.beats);
  // Chapter 3: the newest beat is large; the other two sit beside it as thumbnails.
  const beatSteps = steps.filter((s) => s.kind === 'beat').length;
  const revealedBeats = chapter.beats ? chapter.beats.filter((_, i) => at('beat', i) <= step).length : 0;
  const largeBeat = Math.min(Math.max(revealedBeats - 1, 0), beatSteps - 1);
  const thumbs = (chapter.beats ?? []).map((_, i) => i).filter((i) => i !== largeBeat);

  return (
    <div className={`story chapter chapter--${chapter.id}${hasBeats ? ' chapter--beats' : ''}${isLevelUp ? ' is-levelup' : ''}`}>
      <SettingPanel chapter={chapter} state={panelState(at('setting'), step)} />
      <ChallengePanel chapter={chapter} state={panelState(at('challenge'), step)} />
      {hasBeats ? (
        <>
          {chapter.beats?.map((beat, i) => {
            const state = panelState(at('beat', i), step);
            const slot = i === largeBeat ? 'large' : thumbs.indexOf(i) === 0 ? 'thumb-a' : 'thumb-b';
            return (
              <InkPanel key={beat.id} state={state} field="field-sky" className={`chapter__beat is-${slot}`}>
                <VisualScreen visual={beat.visual} />
                <div className="chapter__beat-side">
                  <span className="chapter__beat-num">{beat.number}</span>
                  <span className="balloon chapter__beat-label">{beat.label}</span>
                  {beat.badge && <span className="chapter__loot mono">◆ {beat.badge}</span>}
                </div>
              </InkPanel>
            );
          })}
          <InkPanel state={panelState(at('beat', 2), step)} field="field-mint" className="chapter__party-panel">
            <PartyStrip members={chapter.party.members} layout="compact" />
          </InkPanel>
        </>
      ) : (
        <QuestPanel chapter={chapter} state={panelState(at('quest'), step)} />
      )}
      <BossPanel chapter={chapter} state={panelState(bossAt, step, isLevelUp)} levelUp={isLevelUp} />
    </div>
  );
}

function SettingPanel({ chapter, state }: ChapterProps & { state: ReturnType<typeof panelState> }) {
  return (
    <InkPanel state={state} field={`field-${chapter.accent}`} className="chapter__setting">
      <Caption small className="chapter__cap">
        {ui.chapterShort} {chapter.number} · {ui.levelPrefix} {chapter.levelFrom}–{chapter.levelTo}
      </Caption>
      {chapter.role && <span className="chapter__role mono">{chapter.role}</span>}
      <div className="chapter__setting-body">
        <h1 className="comic-title chapter__company">{chapter.company}</h1>
        <span className="balloon chapter__setting-label">{chapter.setting.label}</span>
      </div>
    </InkPanel>
  );
}

function ChallengePanel({ chapter, state }: ChapterProps & { state: ReturnType<typeof panelState> }) {
  return (
    <InkPanel state={state} field="field-cream" className="chapter__challenge">
      <Caption small className="chapter__cap">
        {ui.sections.challenge}
      </Caption>
      <span className="chapter__burst" aria-hidden="true">
        !
      </span>
      <p className="ink-text chapter__challenge-label">{chapter.challenge.label}</p>
    </InkPanel>
  );
}

function QuestPanel({ chapter, state }: ChapterProps & { state: ReturnType<typeof panelState> }) {
  const visuals = chapter.visuals ?? [];
  return (
    <InkPanel state={state} field="field-mint" className={`chapter__quest chapter__quest--n${visuals.length}`}>
      <div className="chapter__quest-top">
        <div className="sys chapter__notice">
          <span className="sys-kicker">◆ {ui.sections.questComplete}</span>
          <p className="chapter__notice-label">{chapter.questComplete.label}</p>
        </div>
        <PartyStrip members={chapter.party.members} layout="inline" notes={false} />
      </div>
      <div className="chapter__visuals">
        {visuals.map((key) => (
          <VisualScreen key={key} visual={key} />
        ))}
      </div>
    </InkPanel>
  );
}

function BossPanel({
  chapter,
  state,
  levelUp,
}: ChapterProps & { state: ReturnType<typeof panelState>; levelUp: boolean }) {
  const { boss } = chapter;
  const beaten = levelUp && !boss.carriesForward;
  const silhouetteSize = chapter.beats ? 150 : 330;
  return (
    <InkPanel state={state} field="field-night" className="chapter__boss">
      <div className="chapter__boss-art">
        <BossSilhouette id={boss.id} defeated={beaten} size={silhouetteSize} />
      </div>
      <div className="sys sys--warn chapter__boss-card">
        <span className="sys-kicker">◆ {ui.sections.newBoss}</span>
        <h2 className="chapter__boss-name">{boss.name}</h2>
      </div>
      {levelUp && (
        <>
          <span className={`stamp chapter__stamp${boss.carriesForward ? ' stamp--forward' : ''}`}>
            {boss.carriesForward ? ui.sections.carriesForward : ui.sections.howBeaten}
          </span>
          {!boss.carriesForward && <Caption className="chapter__beaten">{boss.howBeaten.label}</Caption>}
        </>
      )}
    </InkPanel>
  );
}
