import { featuredSideQuests, screens, type Beat, type Card, type DetailStep, type ScreenId } from '../content';

export type { ScreenId };

export interface ScreenDef {
  id: ScreenId;
  /** One step per beat (>= 1). */
  steps: number;
}

/** Main path, in order. Index = position in the HUD progress pips. */
const ORDER: readonly ScreenId[] = [
  'title',
  'about',
  'character',
  'rewind',
  'chapter-1',
  'chapter-2',
  'chapter-3',
  'final',
  'side-quests',
];

export const SCREENS: readonly ScreenDef[] = ORDER.map((id) => ({ id, steps: Math.max(1, screens[id].beats.length) }));

export function screenIndex(id: ScreenId): number {
  return SCREENS.findIndex((s) => s.id === id);
}

export function screenAt(index: number): ScreenDef {
  const def = SCREENS[index];
  if (!def) throw new Error(`No screen at index ${index}`);
  return def;
}

export function lastStep(index: number): number {
  return screenAt(index).steps - 1;
}

export function isScreenId(value: string): value is ScreenId {
  return SCREENS.some((s) => s.id === value);
}

export function beatAt(id: ScreenId, step: number): Beat | undefined {
  const beats = screens[id].beats;
  return beats[Math.min(Math.max(0, step), beats.length - 1)];
}

/** Screens whose first beat opens with a title-card intro (the screen's crumb, large). */
const TITLE_INTRO: readonly ScreenId[] = ['final'];

/**
 * The arrival intro a position plays when the deck reaches it from another screen: a chapter's
 * logo beat plays the logo intro; a title-intro screen's first beat plays the title card.
 */
export type IntroKind = 'logo' | 'title';

export function introKind(id: ScreenId, step: number): IntroKind | null {
  if (beatAt(id, step)?.logo) return 'logo';
  if (step === 0 && TITLE_INTRO.includes(id)) return 'title';
  return null;
}

/** Something that opens in the shared overlay: one or more steps (a card is a single step). */
export interface Detail {
  id: string;
  /** Title for the step counter in the kicker; a card keeps its screen name as the kicker instead. */
  title: string;
  /** Overrides the counter kicker (cards). */
  kicker?: string;
  steps: readonly DetailStep[];
}

function cardDetail(card: Card, kicker: string): Detail {
  return {
    id: card.id,
    title: card.label,
    kicker,
    steps: [{ headline: card.heading ?? card.label, visual: card.visual, lines: card.details }],
  };
}

/**
 * The openable details at a position, by number key (index 0 = key 1): side quests' two chips,
 * a roadmap beat's themes (undefined where a theme has no detail), or the beat's own `cards`.
 */
export function detailsAt(id: ScreenId, step: number): readonly (Detail | undefined)[] {
  const name = screens[id].name;
  if (id === 'side-quests') return featuredSideQuests.map((c) => cardDetail(c, name));
  const beat = beatAt(id, step);
  if (beat?.themes) {
    return beat.themes.map((t) => (t.steps && t.steps.length > 0 ? { id: t.id, title: t.title, steps: t.steps } : undefined));
  }
  return (beat?.cards ?? []).map((c) => cardDetail(c, name));
}

/** The 1-based number keys that open something at a position. */
export function openKeysAt(id: ScreenId, step: number): number[] {
  return detailsAt(id, step).flatMap((d, i) => (d ? [i + 1] : []));
}
