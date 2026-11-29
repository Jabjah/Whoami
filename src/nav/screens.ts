import { featuredSideQuests, screens, type Beat, type Card, type ScreenId } from '../content';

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
  'quests',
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

/** The openable cards at a position (keys 1, 2): side quests' two chips, or the beat's own `cards`. */
export function cardsAt(id: ScreenId, step: number): readonly Card[] {
  if (id === 'side-quests') return featuredSideQuests;
  return beatAt(id, step)?.cards ?? [];
}
