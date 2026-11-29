import { achievements, featuredSideQuests, sideQuests, stats, ui, type Beat } from '../content';
import { BossSilhouette } from '../art/BossSilhouette';
import { CatalogMotif } from '../art/CatalogMotif';
import { Icon } from '../art/Icon';
import { RetailerFlow } from './RetailerFlow';
import { VisualBox, visualComponent } from './Visual';
import './panels.css';

/*
 * One panel per press. Every panel is a pure function of its props (never of the nav
 * state), so the outgoing panel can keep rendering while it slides away.
 */

function Kicker({ text }: { text: string }) {
  if (!text) return null;
  return <span className="kicker mono">{text}</span>;
}

function Chips({ chips, label }: { chips: string[]; label?: string }) {
  return (
    <div className="chips">
      {label && <span className="chips__label mono">{label}</span>}
      <ul className="chips__list">
        {chips.map((c) => (
          <li key={c} className="chips__chip">
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The story panel: kicker, one big headline, optional sub, one picture. */
export function StoryPanel({ beat }: { beat: Beat }) {
  if (beat.picture) {
    return (
      <section className="panel panel--threat">
        <div className="threat__glow" aria-hidden="true" />
        <div className="threat__text">
          <Kicker text={beat.kicker} />
          <h2 className="headline headline--threat">{beat.headline}</h2>
          {beat.sub && <p className="sub sub--threat">{beat.sub}</p>}
        </div>
        <div className="threat__art">
          <BossSilhouette id={beat.picture} size={430} />
        </div>
      </section>
    );
  }

  const hasVisual = Boolean(beat.visual && visualComponent(beat.visual));
  const hasPicture = hasVisual || Boolean(beat.figure) || Boolean(beat.motif);
  return (
    <section
      className={`panel panel--ink${hasPicture ? ' panel--with-picture' : ' panel--plain'}${hasVisual ? ' panel--visual' : ''}${beat.levelUp ? ' panel--levelup' : ''}`}
    >
      <div className="panel__text">
        <Kicker text={beat.kicker} />
        <h2 className="headline">{beat.headline}</h2>
        {beat.sub && <p className="sub">{beat.sub}</p>}
        {beat.chips && !beat.figure && <Chips chips={beat.chips} label={beat.chipsLabel} />}
      </div>
      {beat.visual && hasVisual && (
        <div className="panel__visual-slot">
          <VisualBox name={beat.visual} className="panel__visual" />
        </div>
      )}
      {beat.figure === 'retailer-flow' && <RetailerFlow names={beat.chips ?? []} />}
      {beat.motif && (
        <div className="panel__motif">
          <div className="panel__motif-art sys sys--gold">
            <CatalogMotif tier={4} size={300} />
          </div>
          {beat.caption && <span className="caption panel__caption">{beat.caption}</span>}
        </div>
      )}
    </section>
  );
}

/** "What I bring": five stats, shown once. Evals is dimmed until it is lit. */
export function StatsPanel({ beat, evalsLit }: { beat: Beat; evalsLit: boolean }) {
  return (
    <section className="panel panel--sys sys stats">
      <h2 className="stats__title">{beat.headline}</h2>
      <ol className="stats__rows">
        {stats.map((s) => {
          const dim = s.levelling && !evalsLit;
          const lit = s.levelling && evalsLit;
          const tag = s.signature ? ui.statTags.signature : lit ? ui.statTags.levelling : undefined;
          return (
            <li
              key={s.id}
              className={`stat${s.signature ? ' stat--sig' : ''}${dim ? ' is-dim' : ''}${lit ? ' is-lit' : ''}`}
            >
              <span className="stat__label">
                {s.label}
                {tag && <span className="stat__tag mono">{tag}</span>}
              </span>
              <span className="stat__value mono">{s.value}</span>
              <b className="stat__bar">
                <i style={{ width: `${s.value}%` }} />
              </b>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** "What I've unlocked": achievement tiles; `show` of them are visible. */
export function AchievementsPanel({ beat }: { beat: Beat }) {
  const show = beat.show ?? achievements.length;
  return (
    <section className="panel panel--ink trophies">
      <div className="panel__text">
        <Kicker text={beat.kicker} />
        <h2 className="headline">{beat.headline}</h2>
      </div>
      <ul className="trophies__grid">
        {achievements.slice(0, show).map((a, i) => (
          <li key={a.id} className="trophy sys sys--gold" style={{ animationDelay: `${(i % 3) * 110}ms` }}>
            <span className="trophy__icon">
              <Icon name={a.icon} size={44} />
            </span>
            <span className="trophy__label">{a.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** "Day one": a single big comic caption. */
export function RewindPanel({ beat }: { beat: Beat }) {
  return (
    <section className="panel panel--bare rewind">
      <span className="caption rewind__caption">{beat.headline}</span>
    </section>
  );
}

/** Side quests: two large openable cards, then the rest. */
export function SideQuestsPanel({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <section className="panel panel--bare side">
      <ul className="side__featured">
        {featuredSideQuests.map((q, i) => (
          <li key={q.id}>
            <button type="button" className="side__card sys sys--gold" data-no-advance onClick={() => onOpen(i)}>
              <span className="side__card-icon">
                <Icon name={q.icon} size={64} />
              </span>
              <span className="side__card-label">{q.label}</span>
              <span className="side__card-open mono">
                {ui.openCard} · {i + 1}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <ul className="side__grid">
        {sideQuests.map((q) => (
          <li key={q.id} className="side__tile sys">
            <span className="side__tile-icon">
              <Icon name={q.icon} size={44} />
            </span>
            <span className="side__tile-text">
              <span className="side__tile-label">{q.label}</span>
              {q.note && <span className="side__tile-note">{q.note}</span>}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
