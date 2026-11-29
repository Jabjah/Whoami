import { aboutTiles, achievements, featuredSideQuests, sideQuests, stats, ui, type Beat, type Stat } from '../content';
import { AboutArt } from '../art/AboutArt';
import { BossSilhouette } from '../art/BossSilhouette';
import { CatalogMotif } from '../art/CatalogMotif';
import { Icon } from '../art/Icon';
import { useTween } from '../hooks/useTween';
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

function Lines({ lines }: { lines: string[] }) {
  return (
    <ul className="lines">
      {lines.map((line, i) => (
        <li key={line} className="lines__line" style={{ animationDelay: `${150 + i * 140}ms` }}>
          {line}
        </li>
      ))}
    </ul>
  );
}

/** The closing beat: a comic caption, the hero's next level still loading, and press start. */
function EndingPanel({ beat, level }: { beat: Beat; level: number }) {
  return (
    <section className="panel panel--bare ending">
      <span className="caption ending__caption">{beat.headline}</span>
      <span className="lv-badge lv-shimmer ending__lv">
        {ui.levelPrefix} <span className="mono">{level}</span>
        <span className="ending__loading">· {ui.loading}</span>
      </span>
      <span className="sys ending__start mono">▶ {ui.pressStart}</span>
    </section>
  );
}

/** The story panel: kicker, one big headline, optional sub, one picture. */
export function StoryPanel({ beat }: { beat: Beat }) {
  if (beat.ending) return <EndingPanel beat={beat} level={beat.ending.level} />;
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
  const hasPicture = hasVisual || Boolean(beat.figure);
  const layout = beat.motif ? ' panel--motif' : hasPicture ? ' panel--with-picture' : ' panel--plain';
  return (
    <section
      className={`panel panel--ink${layout}${hasVisual ? ' panel--visual' : ''}${beat.levelUp ? ' panel--levelup' : ''}`}
    >
      <div className="panel__text">
        <Kicker text={beat.kicker} />
        <h2 className="headline">{beat.headline}</h2>
        {beat.sub && <p className="sub">{beat.sub}</p>}
        {beat.lines && <Lines lines={beat.lines} />}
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
            <CatalogMotif tier={4} size={340} />
          </div>
          {beat.caption && <span className="caption panel__caption">{beat.caption}</span>}
        </div>
      )}
    </section>
  );
}

function StatRow({ stat, lit }: { stat: Stat; lit: boolean }) {
  const levelling = lit ? stat.levelling : undefined;
  const value = levelling ? levelling.value : stat.value;
  // the numeral counts down with the bar when the row drains (starts full on a deep link)
  const shown = useTween(value, 1400, stat.value);
  const label = levelling ? levelling.label : stat.label;
  const tag = stat.signature ? ui.statTags.signature : levelling ? ui.statTags.levelling : undefined;
  return (
    <li className={`stat${stat.signature ? ' stat--sig' : ''}${levelling ? ' is-lit' : ''}`}>
      <span className="stat__label">
        {label}
        {tag && <span className="stat__tag mono">{tag}</span>}
      </span>
      <span className="stat__value mono">{Math.round(shown)}</span>
      <b className="stat__bar">
        <i style={{ width: `${value}%`, ['--from' as string]: `${stat.value}%` }} />
      </b>
    </li>
  );
}

/** "PM skills": six stats, shown once, all at full strength; on the second beat the evals row drains. */
export function StatsPanel({ beat, evalsLit }: { beat: Beat; evalsLit: boolean }) {
  return (
    <section className="panel panel--sys sys stats">
      <h2 className="stats__title">{beat.headline}</h2>
      <ol className="stats__rows">
        {stats.map((s) => (
          <StatRow key={s.id} stat={s} lit={evalsLit} />
        ))}
      </ol>
    </section>
  );
}

/** "Who I am": a friendly comic grid of small drawings, each with a short label. */
export function AboutPanel({ beat }: { beat: Beat }) {
  return (
    <section className="panel panel--bare about">
      <header className="about__head">
        <Kicker text={beat.kicker} />
        <h2 className="about__title">{beat.headline}</h2>
      </header>
      <ul className="about__grid">
        {aboutTiles.map((t, i) => (
          <li key={t.id} className={`about__tile about__tile--${t.id}`} style={{ animationDelay: `${80 + i * 90}ms` }}>
            <span className={`about__art about__art--${t.id}`} aria-hidden="true">
              <AboutArt name={t.art} />
            </span>
            <span className="about__label">{t.label}</span>
          </li>
        ))}
      </ul>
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

/** Side quests: four big playful tiles, then a quieter row of two openable chips. */
export function SideQuestsPanel({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <section className="panel panel--bare side">
      <ul className="side__grid">
        {sideQuests.map((q, i) => (
          <li key={q.id} className={`side__tile side__tile--${i + 1}`} style={{ animationDelay: `${i * 90}ms` }}>
            <span className="side__tile-block" aria-hidden="true">
              <Icon name={q.icon} size={110} />
            </span>
            <span className="side__tile-label">{q.label}</span>
          </li>
        ))}
      </ul>
      <div className="side__open">
        <span className="side__open-label mono">{ui.openCard}</span>
        {featuredSideQuests.map((q, i) => (
          <button key={q.id} type="button" className="side__chip sys" data-no-advance onClick={() => onOpen(i)}>
            <span className="side__chip-key mono">{i + 1}</span>
            <span className="side__chip-icon">
              <Icon name={q.icon} size={34} />
            </span>
            {q.label}
          </button>
        ))}
      </div>
    </section>
  );
}
