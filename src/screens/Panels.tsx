import {
  aboutTiles,
  achievementNotes,
  achievements,
  featuredSideQuests,
  sideQuests,
  stats,
  ui,
  type Beat,
  type Card,
  type IconLine,
  type LineIconName,
  type ScreenId,
  type Stat,
} from '../content';
import { AboutArt } from '../art/AboutArt';
import { BossSilhouette } from '../art/BossSilhouette';
import { CatalogMotif } from '../art/CatalogMotif';
import { Icon } from '../art/Icon';
import { RetailerFlow } from './RetailerFlow';
import { TrophyArt } from './TrophyArt';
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

/** A product-graph glyph (nodes and edges), in the Icon style; other names come from Icon. */
function LineIcon({ name, size }: { name: LineIconName; size: number }) {
  if (name !== 'graph') return <Icon name={name} size={size} />;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="5" cy="6" r="2.5" />
      <circle cx="19" cy="5" r="2.5" />
      <circle cx="12" cy="13" r="2.5" />
      <circle cx="6" cy="19.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
      <path d="M7 7.5l3.2 3.6M17.2 6.8l-3.6 4.3M10.4 14.9l-2.6 2.8M14.2 14.4l2.6 2.4M7.5 6h9" />
    </svg>
  );
}

/** Large lines, each led by an icon in a small gold block. */
function IconLines({ lines }: { lines: IconLine[] }) {
  return (
    <ul className="ilines">
      {lines.map((l, i) => (
        <li key={l.text} className="ilines__line" style={{ animationDelay: `${150 + i * 140}ms` }}>
          <span className="ilines__icon">
            <LineIcon name={l.icon} size={40} />
          </span>
          <span className="ilines__text">{l.text}</span>
        </li>
      ))}
    </ul>
  );
}

/** A small openable chip in the panel's bottom-right corner (click or its number key). */
function CornerCards({ cards, onOpen }: { cards: Card[]; onOpen: (i: number) => void }) {
  return (
    <div className="corner-cards">
      {cards.map((c, i) => (
        <button key={c.id} type="button" className="side__chip corner-cards__chip sys" data-no-advance onClick={() => onOpen(i)}>
          <span className="side__chip-icon">
            <Icon name={c.icon} size={30} />
          </span>
          {c.label}
          <span className="side__chip-key mono">{i + 1}</span>
        </button>
      ))}
    </div>
  );
}

/** Large clickable icon tiles, side by side (click or keys 1, 2). */
function CardTiles({ cards, onOpen }: { cards: Card[]; onOpen: (i: number) => void }) {
  return (
    <div className="ctiles">
      {cards.map((c, i) => (
        <button
          key={c.id}
          type="button"
          className={`ctiles__tile ctiles__tile--${i + 1}`}
          data-no-advance
          onClick={() => onOpen(i)}
          style={{ animationDelay: `${i * 110}ms` }}
        >
          <span className="ctiles__block" aria-hidden="true">
            <Icon name={c.icon} size={150} />
          </span>
          <span className="ctiles__foot">
            <span className="ctiles__label">{c.label}</span>
            <span className="side__chip-key mono ctiles__key">{i + 1}</span>
          </span>
        </button>
      ))}
    </div>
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
export function StoryPanel({ beat, onOpen }: { beat: Beat; onOpen: (i: number) => void }) {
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
        <div className={`threat__art${beat.caption ? ' threat__art--captioned' : ''}`}>
          <BossSilhouette id={beat.picture} size={beat.caption ? 390 : 430} />
          {beat.caption && <span className="threat__caption mono">{beat.caption}</span>}
        </div>
      </section>
    );
  }

  if (beat.cardTiles && beat.cards) {
    return (
      <section className="panel panel--ink panel--tiles">
        <div className="panel__text">
          <Kicker text={beat.kicker} />
          <h2 className="headline">{beat.headline}</h2>
        </div>
        <CardTiles cards={beat.cards} onOpen={onOpen} />
      </section>
    );
  }

  const hasVisual = Boolean(beat.visual && visualComponent(beat.visual));
  const hasPicture = hasVisual || Boolean(beat.figure);
  const layout = beat.motif ? ' panel--motif' : hasPicture ? ' panel--with-picture' : ' panel--plain';
  const figureLines = beat.figure === 'retailer-flow' && beat.iconLines;
  return (
    <section
      className={`panel panel--ink${layout}${hasVisual ? ' panel--visual' : ''}${beat.levelUp ? ' panel--levelup' : ''}${
        figureLines ? ' panel--figure-lines' : ''
      }${beat.cards ? ' panel--has-cards' : ''}`}
    >
      <div className="panel__text">
        <Kicker text={beat.kicker} />
        <h2 className="headline">{beat.headline}</h2>
        {beat.sub && <p className="sub">{beat.sub}</p>}
        {beat.footnote && <span className="footnote">{beat.footnote}</span>}
        {beat.lines && <Lines lines={beat.lines} />}
        {beat.iconLines && !figureLines && <IconLines lines={beat.iconLines} />}
        {beat.chips && !beat.figure && <Chips chips={beat.chips} label={beat.chipsLabel} />}
      </div>
      {figureLines && (
        <div className="figure-row">
          <div className="figure-row__flow">
            <RetailerFlow names={beat.chips ?? []} />
          </div>
          <IconLines lines={figureLines} />
        </div>
      )}
      {beat.visual && hasVisual && (
        <div className="panel__visual-slot">
          <VisualBox name={beat.visual} className="panel__visual" />
        </div>
      )}
      {beat.figure === 'retailer-flow' && !figureLines && <RetailerFlow names={beat.chips ?? []} />}
      {beat.motif && (
        <div className="panel__motif">
          <div className="panel__motif-art sys sys--gold">
            <CatalogMotif tier={4} size={420} />
          </div>
          {beat.caption && <span className="caption panel__caption">{beat.caption}</span>}
        </div>
      )}
      {beat.cards && <CornerCards cards={beat.cards} onOpen={onOpen} />}
    </section>
  );
}

type JumpTo = (screen: ScreenId, beat: number) => void;

function StatRow({ stat, lit, onJump }: { stat: Stat; lit: boolean; onJump: JumpTo }) {
  const levelling = lit ? stat.levelling : undefined;
  // bar length only: the scale is relative, so no value is ever printed
  const value = levelling ? levelling.value : stat.value;
  const label = levelling ? levelling.label : stat.label;
  const tag = stat.signature ? ui.statTags.signature : levelling ? ui.statTags.levelling : undefined;
  return (
    <li className={`stat${stat.signature ? ' stat--sig' : ''}${levelling ? ' is-lit' : ''}`}>
      <span className="stat__label">
        {label}
        {tag && <span className="stat__tag mono">{tag}</span>}
      </span>
      <span className="stat__sources" data-no-advance aria-label={ui.statSourcesLabel}>
        {stat.sources.map((src) => (
          <button
            key={`${src.screen}/${src.beat}`}
            type="button"
            className="stat__source mono"
            data-no-advance
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => {
              e.stopPropagation();
              onJump(src.screen, src.beat);
            }}
          >
            {src.label}
            <span className="stat__source-arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        ))}
      </span>
      <b className="stat__bar">
        <i style={{ width: `${value}%`, ['--from' as string]: `${stat.value}%` }} />
      </b>
    </li>
  );
}

/** "PM skills": six stats on a relative scale; footnotes jump to where each was earned; beat two drains evals. */
export function StatsPanel({ beat, evalsLit, onJump }: { beat: Beat; evalsLit: boolean; onJump: JumpTo }) {
  return (
    <section className="panel panel--sys sys stats">
      <h2 className="stats__title">{beat.headline}</h2>
      <ol className="stats__rows">
        {stats.map((s) => (
          <StatRow key={s.id} stat={s} lit={evalsLit} onJump={onJump} />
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

/** "What I've unlocked": four big picture tiles, then a quiet row of two small notes. */
export function AchievementsPanel({ beat }: { beat: Beat }) {
  return (
    <section className="panel panel--bare trophies">
      <header className="trophies__head">
        <Kicker text={beat.kicker} />
        <h2 className="trophies__title">{beat.headline}</h2>
      </header>
      <ul className="trophies__grid">
        {achievements.map((a, i) => (
          <li key={a.id} className={`trophy trophy--${i + 1}`} style={{ animationDelay: `${i * 100}ms` }}>
            <span className="trophy__art">
              <TrophyArt achievement={a} />
            </span>
            <span className={`trophy__label${a.label.length > 28 ? ' trophy__label--long' : ''}`}>{a.label}</span>
          </li>
        ))}
      </ul>
      <ul className="trophies__notes">
        {achievementNotes.map((n) => (
          <li key={n.id} className="trophies__note">
            <Icon name={n.icon} size={30} />
            {n.label}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** "Rewind": a single big comic caption. */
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
